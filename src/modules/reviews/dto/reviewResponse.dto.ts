import { Type } from 'class-transformer';
import { UserResponseDto } from '../../users/dto/userResponse.dto.js';

export class ReviewResponseDto {
  comment: string;
  rating: number;

  @Type(() => UserResponseDto)
  guest: UserResponseDto;
}
