import { QueryFailedError, Repository } from 'typeorm';
import { Unit } from '../entities/unit.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { FilesUploadService } from '../../filesUpload/filesUpload.service.js';
import { Resources } from '../../../common/constants/enums/resources.enum.js';
import { plainToInstance } from 'class-transformer';
import { UnitResponseDto } from '../dto/unitResponse.dto.js';
import { DatabaseError } from 'pg';

export class UploadUnitPhotosUseCase {
  constructor(
    @InjectRepository(Unit) private readonly unitRepo: Repository<Unit>,
    private readonly filesUploadService: FilesUploadService,
  ) {}

  async execute(files: Express.Multer.File[], unitId: string, userId: string) {
    const unit = await this.unitRepo.findOne({
      where: { id: unitId, user: { id: userId } },
    });
    if (!unit) {
      throw new NotFoundException('Unit not found');
    }
    const unitPhotos = await this.filesUploadService.uploadMultipleFiles(
      files,
      Resources.UNITS,
      unitId,
    );
    unit.photos = [...unit.photos, ...unitPhotos]; //uploading new files without remove already existing ones
    try {
      const savedUnit = await this.unitRepo.save(unit);
      return plainToInstance(UnitResponseDto, savedUnit);
    } catch (error) {
      const photosKeys = unitPhotos.map((photo) => photo.key);
      await this.filesUploadService.deleteMultipleFiles(photosKeys);
      throw error;
    }
  }
}
