import { Type } from 'class-transformer';
import { StoredFile } from '../../filesUpload/interface/storedFile.interface.js';
import { Review } from '../../reviews/entities/review.entity.js';
import { ReviewResponseDto } from '../../reviews/dto/reviewResponse.dto.js';

export class UnitResponseDto {
  id: string;
  title: string;
  description: string;
  photos?: StoredFile[]; // as photos not uploaded directly after create unit
  costPerDay: number;
  currency: string;
  roomsCount: number;
  guestsCount: number;
  hasInternetService: boolean;
  hasKitchen: boolean;
  hasPrivateGarage: boolean;
  cityId: string;
  categoryId: string;
}
