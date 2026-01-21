import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from '../../../../domain/entities/user.entity';
import { UserRepository } from '../../../../domain/repositories/user.repository.interface';
import { UserId } from '../../../../domain/value-objects/user-id.vo';
import { toDomain, toPersistence } from '../../../mappers/user.mapper';
import { UserOrmEntity } from '../entities/user.orm-entity';

@Injectable()
export class TypeOrmUserRepository implements UserRepository {
  constructor(
    @InjectRepository(UserOrmEntity)
    private readonly repository: Repository<UserOrmEntity>,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async findById(id: UserId): Promise<User | null> {
    const ormUser = await this.repository.findOneBy({ id: id.getValue() });
    return ormUser ? toDomain(ormUser) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const ormUser = await this.repository.findOneBy({ email });
    return ormUser ? toDomain(ormUser) : null;
  }

  async findAll(limit?: number, offset?: number): Promise<{ data: User[]; total: number }> {
    const [ormUsers, total] = await this.repository.findAndCount({
      take: limit,
      skip: offset,
    });
    return {
      data: ormUsers.map((ormUser) => toDomain(ormUser)),
      total,
    };
  }

  async save(user: User): Promise<void> {
    const ormUser = toPersistence(user);
    await this.repository.save(ormUser);

    // Dispatch domain events
    const events = user.getEvents();
    for (const event of events) {
      const eventName = event.constructor.name
        .replace(/[A-Z]/g, (letter, index) =>
          index === 0 ? letter.toLowerCase() : `.${letter.toLowerCase()}`,
        )
        .replace('.event', '');

      this.eventEmitter.emit(eventName, event);
    }
    user.clearEvents();
  }

  async delete(id: UserId): Promise<void> {
    await this.repository.delete(id.getValue());
  }
}
