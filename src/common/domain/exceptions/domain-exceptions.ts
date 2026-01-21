import { HttpStatus } from '@nestjs/common';

import { DomainException } from './domain-exception';

export class EntityNotFoundException extends DomainException {
  constructor(entity: string, id?: string | number) {
    super(
      id ? `${entity} with ID ${String(id)} not found` : `${entity} not found`,
      HttpStatus.NOT_FOUND,
    );
  }
}

export class ConflictException extends DomainException {
  constructor(message: string) {
    super(message, HttpStatus.CONFLICT);
  }
}

export class UnauthorizedException extends DomainException {
  constructor(message = 'Unauthorized') {
    super(message, HttpStatus.UNAUTHORIZED);
  }
}
