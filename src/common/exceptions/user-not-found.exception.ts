import { DomainException } from '@app/common/exceptions/domain.exception';

export class UserNotFoundException extends DomainException {
  constructor(email?: string) {
    const message = email ? `User with email: ${email} not found` : 'User not found';
    super(message);
  }
}
