import { Type } from 'class-transformer';
import { CountryResponseDto } from '../../countries/dto/countryResponse.dto.js';

export class CityResponseDto {
  id: string;

  name: string;

  @Type(() => CountryResponseDto)
  country: CountryResponseDto;
}
