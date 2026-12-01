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
import { CityService } from './cities.service.js';
import { CreateCityDto } from './dto/createCity.dto.js';
import { Authorize } from '../../common/decorators/role.decorator.js';
import { Roles } from '../../common/constants/enums/role.enum.js';
import { FindAllCitiesDto } from './dto/findAllCities.dto.js';

@Controller('countries/:countryId/cities')
@Authorize(Roles.ADMIN)
export class CityController {
  constructor(private readonly cityService: CityService) {}

  @Post()
  async createCity(
    @Param('countryId', ParseUUIDPipe) countryId: string,
    @Body() data: CreateCityDto,
  ) {
    return await this.cityService.createCity(data, countryId);
  }

  //  GLOBAL SEARCH: GET /cities/search?name=Cairo
  //  Notice the leading slash! This bypasses "countries/:countryId/cities"
  @Get('/cities/search')
  @Authorize(Roles.ADMIN, Roles.GUEST)
  async globalSearch(@Query() query: FindAllCitiesDto) {
    return await this.cityService.globalSearch(query);
  }

  @Get(':id')
  @Authorize(Roles.ADMIN, Roles.GUEST)
  async findCityById(@Param('id', ParseUUIDPipe) id: string) {
    return await this.cityService.findCityById(id);
  }

  @Delete(':id')
  async softDelete(@Param('id', ParseUUIDPipe) id: string) {
    return await this.cityService.softDelete(id);
  }
}
