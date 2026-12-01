import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
  UseInterceptors,
} from '@nestjs/common';
import { BookingService } from './bookings.service.js';
import { Authorize } from '../../common/decorators/role.decorator.js';
import { Roles } from '../../common/constants/enums/role.enum.js';
import { IdempotencyInterceptor } from '../../common/idempotency/interceptors/idempotency.interceptor.js';
import { CreateBookingDto } from './dto/createBooking.dto.js';
import type { Request } from 'express';
import { PaginationDto } from '../../common/dataAccess/dto/pagination.dto.js';

@Controller('bookings')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post()
  @Authorize(Roles.GUEST)
  @UseInterceptors(IdempotencyInterceptor)
  async createBooking(@Body() body: CreateBookingDto, @Req() req: Request) {
    return await this.bookingService.createBooking(req.user?.id!, body);
  }

  @Get(':id')
  @Authorize(Roles.GUEST, Roles.HOST)
  async getBookingById(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: Request,
  ) {
    return await this.bookingService.getBookingById(id, req.user?.id!);
  }

  @Get('my-bookings')
  @Authorize(Roles.GUEST)
  async getAllBookingPerGuest(
    @Query() query: PaginationDto,
    @Req() req: Request,
  ) {
    return await this.bookingService.getAllBookingsPerGuest(
      req.user?.id!,
      query,
    );
  }

  @Patch(':id')
  @Authorize(Roles.HOST)
  async cancelBookingByHost(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: Request,
  ) {
    return await this.bookingService.cancelBookingByHost(id, req.user?.id!);
  }
}
