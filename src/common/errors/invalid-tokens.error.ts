export class InvalidTokensError extends Error {
  constructor() {
    super('Invalid access or refresh token');
  }
}
