import { User } from '../../domain/entities/user.entity';
import { Email } from '../../domain/value-objects/email.vo';
import { Password } from '../../domain/value-objects/password.vo';
import { UserId } from '../../domain/value-objects/user-id.vo';
import { UserOrmEntity } from '../persistence/typeorm/entities/user.orm-entity';

export function toDomain(ormEntity: UserOrmEntity): User {
  const id = new UserId(ormEntity.id);
  const email = new Email(ormEntity.email);
  const password = new Password(ormEntity.passwordHash);
  return new User(id, ormEntity.name, email, password, ormEntity.createdAt);
}

export function toPersistence(user: User): UserOrmEntity {
  const ormEntity = new UserOrmEntity();
  ormEntity.id = user.getId().getValue();
  ormEntity.name = user.getName();
  ormEntity.email = user.getEmail();
  ormEntity.passwordHash = user.getPassword().getValue();
  ormEntity.createdAt = user.getCreatedAt();
  return ormEntity;
}
