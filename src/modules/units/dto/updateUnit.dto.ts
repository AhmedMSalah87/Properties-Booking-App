import { OmitType, PartialType } from '@nestjs/mapped-types';
import { CreateUnitDto } from './createUnit.dto.js';
import { AtLeastOne } from '../../../common/decorators/atLeastOne.decorator.js';

@AtLeastOne()
export class UpdateUnitDto extends PartialType(
  OmitType(CreateUnitDto, ['cityId', 'categoryId'] as const),
) {}
