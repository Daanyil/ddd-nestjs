import { AggregateRoot } from '../../../../common/domain/aggregate-root';
import { UserCreatedEvent } from '../events/user-created.event';
import { Email } from '../value-objects/email.vo';
import { Password } from '../value-objects/password.vo';
import { UserId } from '../value-objects/user-id.vo';

export class User extends AggregateRoot<UserId> {
  private name: string;
  private email: Email;
  private password: Password;

  constructor(id: UserId, name: string, email: Email, password: Password, createdAt: Date) {
    super(id, createdAt);
    this.name = name;
    this.email = email;
    this.password = password;
  }

  static create(name: string, email: Email, password: Password): User {
    if (!name || name.trim().length === 0) {
      throw new Error('User name cannot be empty');
    }
    const user = new User(new UserId(), name, email, password, new Date());

    // Record the event
    user.addEvent(new UserCreatedEvent(user.getId(), email.getValue(), name));

    return user;
  }

  getName(): string {
    return this.name;
  }

  getEmail(): string {
    return this.email.getValue();
  }

  getPassword(): Password {
    return this.password;
  }
}
