import { Test, TestingModule } from '@nestjs/testing';
import { CreateUserUseCase } from 'src/modules/user/application/use-cases/create-user.use-case';
import { USER_REPOSITORY } from 'src/modules/user/domain/repositories/user.repository.interface';
import { CreateUserDto } from 'src/modules/user/application/dtos/create-user.dto';
import { UserAlreadyExistsError } from 'src/modules/user/domain/errors/user-already-exists.error';
import { CryptoService } from 'src/common/services/crypto.service';

const mockUserRepository = {
  save: jest.fn(),
  findByEmail: jest.fn(),
};

const mockCryptoService = {
  hash: jest.fn().mockResolvedValue('hashed_password'),
};

describe('CreateUserUseCase', () => {
  let useCase: CreateUserUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateUserUseCase,
        {
          provide: USER_REPOSITORY,
          useValue: mockUserRepository,
        },
        {
          provide: CryptoService,
          useValue: mockCryptoService,
        },
      ],
    }).compile();

    useCase = module.get<CreateUserUseCase>(CreateUserUseCase);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create a user successfully', async () => {
    const dto: CreateUserDto = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'Password123!',
    };

    mockUserRepository.findByEmail.mockResolvedValue(null);
    mockUserRepository.save.mockResolvedValue(undefined);

    const result = await useCase.execute(dto);

    expect(result).toBeDefined();
    expect(result.getName()).toBe(dto.name);
    expect(result.getEmail()).toBe(dto.email);
    expect(result.getId()).toBeDefined();

    expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(dto.email);
    expect(mockUserRepository.save).toHaveBeenCalled();
  });

  it('should throw error if user already exists', async () => {
    const dto: CreateUserDto = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'Password123!',
    };

    mockUserRepository.findByEmail.mockResolvedValue({ id: '1', ...dto }); // Mock existing user

    await expect(useCase.execute(dto)).rejects.toThrow(UserAlreadyExistsError);

    expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(dto.email);
    expect(mockUserRepository.save).not.toHaveBeenCalled();
  });
});
