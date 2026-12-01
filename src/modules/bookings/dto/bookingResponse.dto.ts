import { Type } from 'class-transformer';
import { BookingStatus } from '../../../common/constants/enums/bookingStatus.enum.js';
import { UnitResponseDto } from '../../units/dto/unitResponse.dto.js';
import { UserResponseDto } from '../../users/dto/userResponse.dto.js';

export class BookingResponseDto {
  id: string;

  @Type(() => UnitResponseDto) // to make this work, find query in typeorm must return with relations
  unit: UnitResponseDto;

  @Type(() => UserResponseDto)
  guest: UserResponseDto;

  checkIn: string;
  checkOut: string;
  guestsCount: number;
  totalPrice: string;
  currency: string;
  status: BookingStatus;
  createdAt: Date;
  updatedAt: Date;
}
