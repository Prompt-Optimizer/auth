export interface UserParams {
  email: string;
  name: string;
  password?: string;
  googleId?: string;
  is_confirmed?: boolean;
  avatar_url?: string;
}
