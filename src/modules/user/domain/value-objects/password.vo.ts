export class Password {
  private readonly value: string;

  constructor(value: string) {
    if (value.length < 8 || value.length > 100) {
      throw new Error('Password must be between 8 and 100 characters long');
    }
    this.value = value;
  }

  getValue(): string {
    return this.value;
  }
}
