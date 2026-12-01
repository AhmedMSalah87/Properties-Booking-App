import { Inject, Injectable } from '@nestjs/common';
import { Resources } from '../../common/constants/enums/resources.enum.js';
import { StoredFile } from './interface/storedFile.interface.js';
import type { UploadFilesInterface } from './interface/uploadFiles.interface.js';
import { FILE_STORAGE } from '../../common/constants/storage.constant.js';

@Injectable()
export class FilesUploadService {
  constructor(
    @Inject(FILE_STORAGE) // token to mark s3 class as interface dependency will reomve in runtime
    private readonly fileStorageProvider: UploadFilesInterface,
  ) {}

  async uploadOneFile(
    file: Express.Multer.File,
    resourceType: Resources,
    resourceId: string,
  ): Promise<StoredFile> {
    const uploadedFiled = await this.fileStorageProvider.uploadOneFile(
      file,
      resourceType,
      resourceId,
    );
    return {
      key: uploadedFiled.key,
      url: uploadedFiled.url,
      mimeType: uploadedFiled.mimeType,
      size: uploadedFiled.size,
    };
  }

  async uploadMultipleFiles(
    files: Express.Multer.File[],
    resourceType: Resources,
    resourceId: string,
  ) {
    return this.fileStorageProvider.uploadMultipleFiles(
      files,
      resourceType,
      resourceId,
    );
  }

  async deleteOneFile(key: string): Promise<void> {
    this.fileStorageProvider.deleteOneFile(key);
  }

  async deleteMultipleFiles(keys: string[]): Promise<void> {
    this.fileStorageProvider.deleteMultipleFiles(keys);
  }
}
