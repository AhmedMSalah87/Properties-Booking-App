import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
} from '@nestjs/common';
import { CreateCountryDto } from './dto/createCountry.dto.js';
import { CountryService } from './countries.service.js';
import { FindAllCountriesDto } from './dto/findAllCountries.dto.js';
import { Authorize } from '../../common/decorators/role.decorator.js';
import { Roles } from '../../common/constants/enums/role.enum.js';

@Controller('countries')
@Authorize(Roles.ADMIN)
export class CountryCountroller {
  constructor(private readonly countryService: CountryService) {}

  @Post()
  async createCountry(@Body() data: CreateCountryDto) {
    return await this.countryService.createCountry(data);
  }

  @Get()
  @Authorize(Roles.ADMIN, Roles.GUEST)
  async findAllCountries(@Query() query: FindAllCountriesDto) {
    return await this.countryService.findAllCountries(query);
  }

  @Get(':id')
  @Authorize(Roles.ADMIN, Roles.GUEST)
  async findCountryById(@Param('id', ParseUUIDPipe) id: string) {
    return await this.countryService.findCountryById(id);
  }

  @Delete(':id')
  async softDelete(@Param('id', ParseUUIDPipe) id: string) {
    return await this.countryService.softDelete(id);
  }
}
