import { BaseEntity } from './base.entity';
import { DomainEvent } from './events/domain-event.interface';

export abstract class AggregateRoot<TId> extends BaseEntity<TId> {
  private events: DomainEvent[] = [];

  protected addEvent(event: DomainEvent): void {
    this.events.push(event);
  }

  getEvents(): DomainEvent[] {
    return [...this.events];
  }

  clearEvents(): void {
    this.events = [];
  }
}
