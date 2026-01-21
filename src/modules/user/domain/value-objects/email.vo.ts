export class Email {
  private readonly value: string;

  constructor(value: string) {
    if (!this.validate(value)) {
      throw new Error('Invalid email format');
    }
    this.value = value;
  }

  // Value Objects are defined by their value, not an ID.
  // They should be immutable.
  getValue(): string {
    return this.value;
  }

  private validate(email: string): boolean {
    // Simple regex for demonstration
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // Value Objects often have equality checks based on value
  equals(other: Email): boolean {
    return this.value === other.value;
  }
}
