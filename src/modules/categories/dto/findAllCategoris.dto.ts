import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../common/dataAccess/dto/pagination.dto.js';

export class FindAllCategoriesDto extends PaginationDto {
  @IsOptional()
  @IsString()
  name?: string;
}
