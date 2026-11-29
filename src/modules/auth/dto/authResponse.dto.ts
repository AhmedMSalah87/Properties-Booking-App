import { Expose, Type } from 'class-transformer';
import { UserResponseDto } from '../../users/dto/userResponse.dto.js';

export class AuthResponseDto {
  @Expose()
  @Type(() => UserResponseDto)
  user: UserResponseDto;

  @Expose()
  accessToken: string;

  @Expose()
  refreshToken: string;
}
