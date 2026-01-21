import { v4 as uuidv4, validate as validateUuid } from 'uuid';

export abstract class IdValueObject {
  protected readonly value: string;

  constructor(value?: string) {
    if (value && !validateUuid(value)) {
      throw new Error('Invalid UUID format');
    }
    this.value = value ?? uuidv4();
  }

  getValue(): string {
    return this.value;
  }

  equals(other: IdValueObject): boolean {
    return this.value === other.getValue();
  }

  toString(): string {
    return this.value;
  }
}
