import { User } from '../../domain/entities/user.entity';
import { UserResponseDto } from '../dtos/user-response.dto';

export function toDto(user: User): UserResponseDto {
  return {
    id: user.getId().getValue(),
    name: user.getName(),
    email: user.getEmail(),
    createdAt: user.getCreatedAt().toISOString(),
  };
}
