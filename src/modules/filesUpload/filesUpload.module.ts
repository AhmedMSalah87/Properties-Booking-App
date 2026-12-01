import { Module } from '@nestjs/common';
import { FilesUploadService } from './filesUpload.service.js';
import { S3FileStorageService } from './storage/s3/s3FileStorage.service.js';
import { FILE_STORAGE } from '../../common/constants/storage.constant.js';
import 'multer';

@Module({
  providers: [
    S3FileStorageService,
    { provide: FILE_STORAGE, useExisting: S3FileStorageService },
    FilesUploadService,
  ],
  exports: [FilesUploadService],
})
export class FilesUploadModule {}
