import { User } from '../entities/user.entity';
import { UserId } from '../value-objects/user-id.vo';

export const USER_REPOSITORY = 'USER_REPOSITORY';

export interface UserRepository {
  findById(id: UserId): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findAll(limit?: number, offset?: number): Promise<{ data: User[]; total: number }>;
  save(user: User): Promise<void>;
  delete(id: UserId): Promise<void>;
}
