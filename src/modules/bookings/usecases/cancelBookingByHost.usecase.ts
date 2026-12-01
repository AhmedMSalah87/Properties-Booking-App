import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from '../entities/bookings.entity.js';
import { In, Repository } from 'typeorm';
import { BookingStatus } from '../../../common/constants/enums/bookingStatus.enum.js';
import { plainToInstance } from 'class-transformer';
import { BookingResponseDto } from '../dto/bookingResponse.dto.js';

export class CancelBookingByHostUseCase {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepo: Repository<Booking>,
  ) {}

  async execute(bookingId: string, userId: string) {
    const booking = await this.bookingRepo.findOneOrFail({
      where: {
        id: bookingId,
        unit: { user: { id: userId } }, // check owner of unit
        status: In([BookingStatus.PENDING, BookingStatus.CONFIRMED]),
      },
    });
    booking.status = BookingStatus.CANCELLED;
    await this.bookingRepo.save(booking);
    return plainToInstance(BookingResponseDto, booking);
  }
}
