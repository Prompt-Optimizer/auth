import { HttpStatus } from '@nestjs/common';

import { InvalidPasswordException } from '@app/common/exceptions/invalid-password.exception';
import { InvalidTokensException } from '@app/common/exceptions/invalid-tokens.exception';
import { UserExistsException } from '@app/common/exceptions/user-exists.exception';
import { UserNotFoundException } from '@app/common/exceptions/user-not-found.exception';

interface ExceptionInfo {
  status: HttpStatus;
}

export const exceptionsMap = new Map<unknown, ExceptionInfo>([
  [InvalidPasswordException, { status: HttpStatus.UNAUTHORIZED }],
  [InvalidTokensException, { status: HttpStatus.UNAUTHORIZED }],
  [UserExistsException, { status: HttpStatus.CONFLICT }],
  [UserNotFoundException, { status: HttpStatus.NOT_FOUND }],
]);

export const defaultExceptionInfo = {
  status: HttpStatus.INTERNAL_SERVER_ERROR,
};
