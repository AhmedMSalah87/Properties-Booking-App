import { Resources } from '../../../common/constants/enums/resources.enum.js';
import { StoredFile } from './storedFile.interface.js';

export interface UploadFilesInterface {
  uploadOneFile(
    file: Express.Multer.File,
    resourceType: Resources,
    resourceId: string,
  ): Promise<StoredFile>;
  deleteOneFile(key: string): Promise<void>;
  uploadMultipleFiles(
    files: Express.Multer.File[],
    resourceType: Resources,
    resourceId: string,
  ): Promise<StoredFile[]>;
  deleteMultipleFiles(keys: string[]): Promise<void>;
}
