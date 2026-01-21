import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CryptoService } from '../../common/services/crypto.service';
import { UserCreatedHandler } from './application/handlers/user-created.handler';
import { CreateUserUseCase } from './application/use-cases/create-user.use-case';
import { FindUsersUseCase } from './application/use-cases/find-users.use-case';
import { USER_REPOSITORY } from './domain/repositories/user.repository.interface';
import { UserOrmEntity } from './infrastructure/persistence/typeorm/entities/user.orm-entity';
import { TypeOrmUserRepository } from './infrastructure/persistence/typeorm/repositories/type-orm-user.repository';
import { UserController } from './interface/http/user.controller';

@Module({
  imports: [TypeOrmModule.forFeature([UserOrmEntity])],
  controllers: [UserController],
  providers: [
    CreateUserUseCase,
    FindUsersUseCase,
    UserCreatedHandler,
    CryptoService,
    {
      provide: USER_REPOSITORY,
      useClass: TypeOrmUserRepository,
    },
  ],
  exports: [USER_REPOSITORY],
})
// eslint-disable-next-line @typescript-eslint/no-extraneous-class
export class UserModule {}
