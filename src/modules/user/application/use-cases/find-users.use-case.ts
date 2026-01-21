import { Inject, Injectable } from '@nestjs/common';

import { BaseFindUseCase } from '../../../../common/application/use-cases/base-find.use-case';
import { User } from '../../domain/entities/user.entity';
import type { UserRepository } from '../../domain/repositories/user.repository.interface';
import { USER_REPOSITORY } from '../../domain/repositories/user.repository.interface';

@Injectable()
export class FindUsersUseCase extends BaseFindUseCase<User> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
  ) {
    super();
  }

  protected getRepository(): UserRepository {
    return this.userRepository;
  }
}
