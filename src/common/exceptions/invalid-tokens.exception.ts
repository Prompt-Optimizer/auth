import { DomainException } from '@app/common/exceptions/domain.exception';

export class InvalidTokensException extends DomainException {
  constructor() {
    super('Invalid access or refresh token');
  }
}
