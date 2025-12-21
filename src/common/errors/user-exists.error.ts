export class UserExistsError extends Error {
  constructor(email?: string) {
    const message = email ? `User with email: ${email} has already created` : 'User has already created';
    super(message);
  }
}
