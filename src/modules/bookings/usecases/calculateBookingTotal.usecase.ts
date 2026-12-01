import { Injectable } from '@nestjs/common';

@Injectable()
export class CalculateBookingTotalUseCase {
  constructor() {}

  execute(unitCostPerDay: number, startDate: string, endDate: string) {
    const checkInDate = new Date(startDate);
    const checkOutDate = new Date(endDate);
    const durationInMs = checkOutDate.getTime() - checkInDate.getTime();
    const msInDay = 1000 * 60 * 60 * 24;
    const durationInDays = durationInMs / msInDay;
    return Math.floor(durationInDays) * unitCostPerDay;
  }
}
