import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../common/dataAccess/dto/pagination.dto.js';

export class FindAllCountriesDto extends PaginationDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  code?: string;
}
