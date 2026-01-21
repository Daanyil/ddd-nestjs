export class Country {
  constructor(
    public readonly name: string,
    public readonly code: string,
    public readonly data?: Record<string, unknown>,
  ) {}
}
