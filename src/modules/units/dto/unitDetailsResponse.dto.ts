import { Type } from 'class-transformer';
import { ReviewResponseDto } from '../../reviews/dto/reviewResponse.dto.js';
import { UnitResponseDto } from './unitResponse.dto.js';

export class UnitDetailsResponseDto extends UnitResponseDto {
  @Type(() => ReviewResponseDto)
  reviews: ReviewResponseDto[];
}
