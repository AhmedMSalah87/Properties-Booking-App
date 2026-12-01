import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from '../entities/bookings.entity.js';
import { In, Not, Raw, Repository } from 'typeorm';
import { BadRequestException, Injectable } from '@nestjs/common';
import { BookingStatus } from '../../../common/constants/enums/bookingStatus.enum.js';

@Injectable()
export class CheckAvailabilityUseCase {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepo: Repository<Booking>,
  ) {}

  async execute(
    unitId: string,
    startDate: string,
    endDate: string,
    bookingId?: string,
  ) {
    if (startDate >= endDate) {
      throw new BadRequestException('Check-out must be after check-in');
    }
    //check if unit already booked
    const existingBooking = await this.bookingRepo.findOne({
      where: {
        unit: { id: unitId },
        checkIn: Raw((alias) => `${alias} < :endDate`, { endDate }),
        checkOut: Raw((alias) => `${alias} > :startDate`, { startDate }),
        status: In([BookingStatus.PENDING, BookingStatus.CONFIRMED]),
        ...(bookingId && { id: Not(bookingId) }),
        //this line help with use condition obly when bookingId exists
        //the condition in parenthesis solve first, if true return the object on right side,
        //which will then extracted bu spread operator
        //the benefit of this checking to exclude already existed booking
        //  by guest and help when update booking
      },
    });
    if (existingBooking) {
      throw new BadRequestException('Unit already booked at selected dates');
    }
  }
}
