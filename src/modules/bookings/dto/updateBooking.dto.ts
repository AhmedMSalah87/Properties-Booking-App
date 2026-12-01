import { OmitType, PartialType } from '@nestjs/mapped-types';
import { CreateBookingDto } from './createBooking.dto.js';
import { AtLeastOne } from '../../../common/decorators/atLeastOne.decorator.js';

@AtLeastOne()
export class UpdateBookingDto extends PartialType(
  OmitType(CreateBookingDto, ['unitId'] as const),
) {}
