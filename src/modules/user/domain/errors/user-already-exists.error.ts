import { ConflictException } from '../../../../common/domain/exceptions/domain-exceptions';

export class UserAlreadyExistsError extends ConflictException {
  constructor(email: string) {
    super(`User with email ${email} already exists`);
  }
}
