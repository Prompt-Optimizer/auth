export class UserNotFoundError extends Error {
  constructor(email?: string) {
    const message = email ? `User with email: ${email} not found` : 'User not found';
    super(message);
  }
}
