import { DomainException } from '@app/common/exceptions/domain.exception';

export class UserExistsException extends DomainException {
  constructor(email?: string) {
    const message = email ? `User with email: ${email} has already created` : 'User has already created';
    super(message);
  }
}
