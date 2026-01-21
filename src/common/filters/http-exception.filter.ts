import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { QueryFailedError } from 'typeorm';

import { DomainException } from '../domain/exceptions/domain-exception';

/**
 * Exception filter for handling exceptions globally.
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // Attempt to extract requestId safely from Request if it exists (e.g. added by pino-http)
    const requestId =
      'id' in request ? (request as unknown as Record<string, unknown>).id : undefined;

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | object = 'Internal server error';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      message = exception.getResponse();
    } else if (exception instanceof DomainException) {
      status = exception.statusCode;
      message = exception.message;
    } else if (exception instanceof QueryFailedError) {
      const driverError = exception.driverError as { code?: string };
      if (driverError.code === '23505') {
        status = HttpStatus.CONFLICT;
        message = 'Entity already exists';
      }
    }

    const errorMessage =
      typeof message === 'string'
        ? message
        : ((message as { message?: string }).message ?? JSON.stringify(message));

    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message: errorMessage,
      requestId:
        typeof requestId === 'string' || typeof requestId === 'number' ? requestId : undefined,
    };

    // Log the error using NestJS Logger (which is often redirected to nice pino logger)
    const logMessage = exception instanceof Error ? exception.stack : exception;
    this.logger.error(logMessage);

    response.status(status).json(errorResponse);
  }
}
