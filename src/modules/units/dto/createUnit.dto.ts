import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateUnitDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  description: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  address: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(1)
  costPerDay: number;

  @IsInt()
  @Min(1)
  roomsCount: number;

  @IsInt()
  @Min(1)
  guestsCount: number;

  @IsBoolean()
  hasInternetService: boolean;

  @IsBoolean()
  hasKitchen: boolean;

  @IsBoolean()
  hasPrivateGarage: boolean;

  @IsUUID()
  cityId: string;

  @IsUUID()
  categoryId: string;
}
