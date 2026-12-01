import { Injectable } from '@nestjs/common';
import { CreateBookingUseCase } from './usecases/createBooking.usecase.js';
import { CreateBookingDto } from './dto/createBooking.dto.js';
import { GetBookingByIdUseCase } from './usecases/getBookingById.usecase.js';
import { GetAllBookingsPerGuestUseCase } from './usecases/getAllBookingsPerGuest.usecase.js';
import { PaginationDto } from '../../common/dataAccess/dto/pagination.dto.js';
import { CancelBookingByHostUseCase } from './usecases/cancelBookingByHost.usecase.js';

@Injectable()
export class BookingService {
  constructor(
    private readonly createBookingUseCase: CreateBookingUseCase,
    private readonly getBookingByIdUseCase: GetBookingByIdUseCase,
    private readonly getAllBookingsPerGuestUseCase: GetAllBookingsPerGuestUseCase,
    private readonly cancelBookingByHostUseCase: CancelBookingByHostUseCase,
  ) {}

  async createBooking(guestId: string, data: CreateBookingDto) {
    return this.createBookingUseCase.execute(guestId, data);
  }

  async getBookingById(bookingId: string, userId: string) {
    return this.getBookingByIdUseCase.execute(bookingId, userId);
  }

  async getAllBookingsPerGuest(guestId: string, pagination: PaginationDto) {
    return this.getAllBookingsPerGuestUseCase.execute(guestId, pagination);
  }

  async cancelBookingByHost(bookingId: string, userId: string) {
    return this.cancelBookingByHostUseCase.execute(bookingId, userId);
  }
}
