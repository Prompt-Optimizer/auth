import { HttpStatus } from '@nestjs/common';

import {
  InvalidCredentialsTokenException,
  InvalidPasswordException,
  InvalidTokensException,
  UserExistsException,
  UserNotFoundException,
} from '@app/common/exceptions';

interface ExceptionInfo {
  status: HttpStatus;
}

export const exceptionsMap = new Map<unknown, ExceptionInfo>([
  [InvalidPasswordException, { status: HttpStatus.UNAUTHORIZED }],
  [InvalidTokensException, { status: HttpStatus.UNAUTHORIZED }],
  [UserExistsException, { status: HttpStatus.CONFLICT }],
  [UserNotFoundException, { status: HttpStatus.NOT_FOUND }],
  [InvalidCredentialsTokenException, { status: HttpStatus.UNAUTHORIZED }],
]);

export const defaultExceptionInfo = {
  status: HttpStatus.INTERNAL_SERVER_ERROR,
};
