import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

import { UserCreatedEvent } from '../../domain/events/user-created.event';

@Injectable()
export class UserCreatedHandler {
  private readonly logger = new Logger(UserCreatedHandler.name);

  @OnEvent('user.created')
  handleUserCreatedEvent(event: UserCreatedEvent): void {
    // In a real application, this could send a welcome email,
    // initialize some profile data, or communicate with other microservices.
    this.logger.log(
      `Handling UserCreatedEvent for user: ${event.userId.getValue()} (${event.email})`,
    );
  }
}
