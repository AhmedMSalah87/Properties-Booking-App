import { Injectable } from '@nestjs/common';
import { CreateUnitUseCase } from './useCases/createUnit.useCase.js';
import { CreateUnitDto } from './dto/createUnit.dto.js';
import { UploadUnitPhotosUseCase } from './useCases/uploadUnitPhotos.useCase.js';
import { DeleteUnitPhotoUseCase } from './useCases/deleteUnitPhoto.useCase.js';
import { FindUnitByIdUseCase } from './useCases/findUnitById.useCase.js';
import { FindAllUnitsPerHostUseCase } from './useCases/findAllUnitsPerHost.useCase.js';
import { FindAllUnitsDto } from './dto/findAllUnits.dto.js';
import { UpdateUnitDto } from './dto/updateUnit.dto.js';
import { UpdateUnitUseCase } from './useCases/updateUnit.useCase.js';
import { UpdateRatingUseCase } from './useCases/updateRating.usecase.js';
import { EntityManager } from 'typeorm';

@Injectable()
export class UnitService {
  constructor(
    private readonly createUnitUseCase: CreateUnitUseCase,
    private readonly uploadUnitPhotosUseCase: UploadUnitPhotosUseCase,
    private readonly deleteUnitPhotoUseCase: DeleteUnitPhotoUseCase,
    private readonly findUnitByIdUseCase: FindUnitByIdUseCase,
    private readonly findAllUnitsPerHostUseCase: FindAllUnitsPerHostUseCase,
    private readonly updateUnitUseCase: UpdateUnitUseCase,
    private readonly updateRatingUseCase: UpdateRatingUseCase,
  ) {}

  async createUnit(data: CreateUnitDto, userId: string) {
    return this.createUnitUseCase.execute(data, userId);
  }

  async uploadPhotos(
    files: Express.Multer.File[],
    unitId: string,
    userId: string,
  ) {
    return this.uploadUnitPhotosUseCase.execute(files, unitId, userId);
  }

  async deletePhoto(unitId: string, key: string, userId: string) {
    return this.deleteUnitPhotoUseCase.execute(unitId, key, userId);
  }

  async findUnitById(unitId: string) {
    return this.findUnitByIdUseCase.execute(unitId);
  }

  async findAllUnitsPerHost(hostId: string, data: FindAllUnitsDto) {
    return this.findAllUnitsPerHostUseCase.execute(hostId, data);
  }

  async updateUnit(unitId: string, data: UpdateUnitDto, userId: string) {
    return this.updateUnitUseCase.execute(unitId, data, userId);
  }

  async updateRating(rating: number, unitId: string, manager?: EntityManager) {
    return this.updateRatingUseCase.execute(rating, unitId, manager);
  }
}
