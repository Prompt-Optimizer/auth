import { DomainException } from '@app/common/exceptions/domain.exception';

export class InvalidCredentialsTokenException extends DomainException {
  constructor(provider: string) {
    super(`Invalid ${provider} token credentials`);
  }
}
