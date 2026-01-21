import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import {
  PaginatedResponseDto,
  PaginationQueryDto,
} from '../../../../common/application/dtos/pagination.dto';
import { PaginatedApiResponse } from '../../../../common/interface/http/swagger.utils';
import { CreateUserDto } from '../../application/dtos/create-user.dto';
import { UserResponseDto } from '../../application/dtos/user-response.dto';
import { toDto as userToDto } from '../../application/mappers/user-dto.mapper';
import { CreateUserUseCase } from '../../application/use-cases/create-user.use-case';
import { FindUsersUseCase } from '../../application/use-cases/find-users.use-case';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly findUsersUseCase: FindUsersUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create user' })
  async create(@Body() createUserDto: CreateUserDto): Promise<UserResponseDto> {
    const user = await this.createUserUseCase.execute(createUserDto);
    return userToDto(user);
  }

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @PaginatedApiResponse(UserResponseDto)
  async findAll(
    @Query() query: PaginationQueryDto,
  ): Promise<PaginatedResponseDto<UserResponseDto>> {
    const paginatedUsers = await this.findUsersUseCase.execute(query);
    return new PaginatedResponseDto(
      paginatedUsers.data.map((user) => userToDto(user)),
      paginatedUsers.total,
      paginatedUsers.page,
      paginatedUsers.limit,
    );
  }
}
