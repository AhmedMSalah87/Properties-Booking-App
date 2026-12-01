import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Unit } from '../entities/unit.entity.js';
import { Repository } from 'typeorm';
import { FilesUploadService } from '../../filesUpload/filesUpload.service.js';

@Injectable()
export class DeleteUnitPhotoUseCase {
  constructor(
    @InjectRepository(Unit) private readonly unitRepo: Repository<Unit>,
    private readonly filesUploadService: FilesUploadService,
  ) {}

  async execute(unitId: string, key: string, userId: string) {
    const unit = await this.unitRepo.findOneOrFail({
      where: { id: unitId, user: { id: userId } },
    });
    const photoExists = unit.photos.some((photo) => photo.key === key);
    if (!photoExists) {
      throw new NotFoundException('Photo not found');
    }
    await this.filesUploadService.deleteOneFile(key);
    unit.photos = unit.photos.filter((photo) => photo.key !== key);
    await this.unitRepo.save(unit);
  }
}
