import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from '../entities/bookings.entity.js';
import { Repository } from 'typeorm';
import { PaginationDto } from '../../../common/dataAccess/dto/pagination.dto.js';
import { PaginatedResponseDto } from '../../../common/dataAccess/dto/paginatedResponse.dto.js';
import { BookingResponseDto } from '../dto/bookingResponse.dto.js';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class GetAllBookingsPerGuestUseCase {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepo: Repository<Booking>,
  ) {}

  async execute(guestId: string, pagination: PaginationDto) {
    const { page = 1, limit = 10 } = pagination;
    const bookings = await this.bookingRepo.find({
      where: { guest: { id: guestId } },
      take: limit,
      skip: (page - 1) * limit,
    });
    return {
      data: plainToInstance(BookingResponseDto, bookings),
      meta: { page, limit },
    } satisfies PaginatedResponseDto<BookingResponseDto>;
  }
}
