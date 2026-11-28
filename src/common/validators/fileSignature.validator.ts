import { FileValidator } from '@nestjs/common';
import { fileTypeFromBuffer } from 'file-type';
import { allowedFileTypes } from '../constants/fileType.constant.js';

export class FileSignatureValidator extends FileValidator {
  constructor() {
    super({});
  }
  async isValid(file?: Express.Multer.File): Promise<boolean> {
    if (!file?.buffer.length) return false;
    const detectedType = await fileTypeFromBuffer(file.buffer);
    if (!detectedType) return false;
    return (
      file.mimetype === detectedType.mime &&
      allowedFileTypes.includes(detectedType.mime)
    );
  }

  buildErrorMessage(file: Express.Multer.File): string {
    return 'Only valid JPEG and PNG file signatures are allowed.';
  }
}
