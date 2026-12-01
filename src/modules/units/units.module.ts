import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Unit } from './entities/unit.entity.js';
import { UnitController } from './units.controller.js';
import { UnitService } from './units.service.js';
import { CreateUnitUseCase } from './useCases/createUnit.useCase.js';
import { UploadUnitPhotosUseCase } from './useCases/uploadUnitPhotos.useCase.js';
import { FindUnitByIdUseCase } from './useCases/findUnitById.useCase.js';
import { DeleteUnitPhotoUseCase } from './useCases/deleteUnitPhoto.useCase.js';
import { FilesUploadModule } from '../filesUpload/filesUpload.module.js';
import { CityModule } from '../cities/cities.module.js';
import { CategoryModule } from '../categories/categories.module.js';
import { FindAllUnitsPerHostUseCase } from './useCases/findAllUnitsPerHost.useCase.js';
import { UpdateUnitUseCase } from './useCases/updateUnit.useCase.js';
import { UpdateRatingUseCase } from './useCases/updateRating.usecase.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Unit]),
    FilesUploadModule,
    CityModule,
    CategoryModule,
  ],
  controllers: [UnitController],
  providers: [
    UnitService,
    CreateUnitUseCase,
    UploadUnitPhotosUseCase,
    FindUnitByIdUseCase,
    DeleteUnitPhotoUseCase,
    FindAllUnitsPerHostUseCase,
    UpdateUnitUseCase,
    UpdateRatingUseCase,
  ],
  exports: [UnitService],
})
export class UnitModule {}
