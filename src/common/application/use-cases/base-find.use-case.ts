import { PaginatedResponseDto, PaginationQueryDto } from '../dtos/pagination.dto';

export interface RepositoryWithPagination<T> {
  findAll(limit?: number, offset?: number): Promise<{ data: T[]; total: number }>;
}

export abstract class BaseFindUseCase<T> {
  protected abstract getRepository(): RepositoryWithPagination<T>;

  async execute(query: PaginationQueryDto): Promise<PaginatedResponseDto<T>> {
    const repository = this.getRepository();
    const { data, total } = await repository.findAll(query.limit, query.skip);

    return new PaginatedResponseDto(data, total, query.page ?? 1, query.limit ?? 10);
  }
}
