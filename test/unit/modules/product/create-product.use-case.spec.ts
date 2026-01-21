import { Test, TestingModule } from '@nestjs/testing';
import { CreateProductUseCase } from 'src/modules/product/application/use-cases/create-product.use-case';
import { PRODUCT_REPOSITORY } from 'src/modules/product/domain/repositories/product.repository.interface';
import { USER_REPOSITORY } from 'src/modules/user/domain/repositories/user.repository.interface';
import { CreateProductDto } from 'src/modules/product/application/dtos/create-product.dto';
import { EntityNotFoundException } from 'src/common/domain/exceptions/domain-exceptions';

const mockProductRepository = {
  save: jest.fn(),
};

const mockUserRepository = {
  findById: jest.fn(),
};

describe('CreateProductUseCase', () => {
  let useCase: CreateProductUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateProductUseCase,
        {
          provide: PRODUCT_REPOSITORY,
          useValue: mockProductRepository,
        },
        {
          provide: USER_REPOSITORY,
          useValue: mockUserRepository,
        },
      ],
    }).compile();

    useCase = module.get<CreateProductUseCase>(CreateProductUseCase);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create a product successfully', async () => {
    const dto: CreateProductDto = {
      name: 'Phone',
      amount: 999,
      currency: 'USD',
      ownerId: '550e8400-e29b-41d4-a716-446655440000',
    };

    mockUserRepository.findById.mockResolvedValue({ id: 'some-id' }); // Mock owner exists
    mockProductRepository.save.mockResolvedValue(undefined);

    const result = await useCase.execute(dto);

    expect(result).toBeDefined();
    expect(result.getName()).toBe(dto.name);
    expect(result.getPrice().getAmount()).toBe(dto.amount);
    expect(result.getPrice().getCurrency()).toBe(dto.currency);
    expect(mockProductRepository.save).toHaveBeenCalled();
  });

  it('should throw EntityNotFoundException if owner does not exist', async () => {
    const dto: CreateProductDto = {
      name: 'Phone',
      amount: 999,
      currency: 'USD',
      ownerId: '550e8400-e29b-41d4-a716-446655440001', // Valid UUID but not found
    };

    mockUserRepository.findById.mockResolvedValue(null);

    await expect(useCase.execute(dto)).rejects.toThrow(EntityNotFoundException);
  });

  it('should throw error if ownerId is invalid UUID', async () => {
    const dto: CreateProductDto = {
      name: 'Phone',
      amount: 999,
      currency: 'USD',
      ownerId: 'invalid-uuid',
    };

    await expect(useCase.execute(dto)).rejects.toThrow('Invalid UUID format');
  });
});
