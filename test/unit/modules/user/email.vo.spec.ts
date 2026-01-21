import { Email } from 'src/modules/user/domain/value-objects/email.vo';

describe('Email Value Object', () => {
  it('should create a valid email', () => {
    const emailStr = 'test@example.com';
    const email = new Email(emailStr);
    expect(email.getValue()).toBe(emailStr);
  });

  it('should throw error for invalid email', () => {
    expect(() => new Email('invalid-email')).toThrow('Invalid email format');
  });

  it('should be equal to another email with same value', () => {
    const email1 = new Email('test@example.com');
    const email2 = new Email('test@example.com');
    expect(email1.equals(email2)).toBe(true);
  });
});
