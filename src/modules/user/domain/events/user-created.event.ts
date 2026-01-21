import { DomainEvent } from '../../../../common/domain/events/domain-event.interface';
import { UserId } from '../value-objects/user-id.vo';

export class UserCreatedEvent implements DomainEvent {
  public readonly occurredOn: Date;

  constructor(
    public readonly userId: UserId,
    public readonly email: string,
    public readonly name: string,
  ) {
    this.occurredOn = new Date();
  }

  getAggregateId(): string {
    return this.userId.getValue();
  }
}
