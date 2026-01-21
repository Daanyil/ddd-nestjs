export abstract class BaseEntity<TId> {
  protected readonly id: TId;
  protected readonly createdAt: Date;

  constructor(id: TId, createdAt: Date) {
    this.id = id;
    this.createdAt = createdAt;
  }

  getId(): TId {
    return this.id;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }
}
