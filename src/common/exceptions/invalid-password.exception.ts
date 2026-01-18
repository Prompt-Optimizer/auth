import { DomainException } from '@app/common/exceptions/domain.exception';

export class InvalidPasswordException extends DomainException {
  constructor() {
    super('Invalid password');
  }
}
