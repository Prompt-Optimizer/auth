import { UserDocument } from '../../infrastructure/user.schema';
import { UserResponseDto } from '../dto/user.response.dto';

export class UserMapper {
  static toResponse(user: UserDocument): UserResponseDto {
    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      avatar_url: user.avatar_url,
    };
  }
}
