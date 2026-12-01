import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from '../entities/bookings.entity.js';
import { Repository } from 'typeorm';
import { CreateBookingDto } from '../dto/createBooking.dto.js';
import { UnitService } from '../../units/units.service.js';
import { CheckAvailabilityUseCase } from './checkAvailability.usecase.js';
import { BookingStatus } from '../../../common/constants/enums/bookingStatus.enum.js';
import { CalculateBookingTotalUseCase } from './calculateBookingTotal.usecase.js';

export class CreateBookingUseCase {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepo: Repository<Booking>,
    private readonly unitService: UnitService,
    private readonly checkAvailabiltyUseCase: CheckAvailabilityUseCase,
    private readonly calculateBookingTotalUseCase: CalculateBookingTotalUseCase,
  ) {}

  async execute(guestId: string, data: CreateBookingDto) {
    const { unitId, startDate, endDate, guestsCount } = data;
    const unit = await this.unitService.findUnitById(unitId);
    await this.checkAvailabiltyUseCase.execute(unit.id, startDate, endDate);
    const bookingTotalPrice = this.calculateBookingTotalUseCase.execute(
      unit.costPerDay,
      startDate,
      endDate,
    );
    await this.bookingRepo.save({
      unit: { id: unit.id },
      checkIn: startDate,
      checkOut: endDate,
      guestsCount,
      guest: { id: guestId },
      status: BookingStatus.PENDING,
      totalPrice: bookingTotalPrice.toFixed(2),
      currency: unit.currency,
    });
  }
}
