import {
  DeleteObjectCommand,
  DeleteObjectsCommand,
  PutObjectCommand,
  S3Client,
  S3ServiceException,
} from '@aws-sdk/client-s3';
import { ConfigService } from '@nestjs/config';
import { Environmentariables } from '../../../../common/configuration/environment.interface.js';
import { extname } from 'node:path';
import { randomUUID } from 'node:crypto';
import { Resources } from '../../../../common/constants/enums/resources.enum.js';
import {
  Injectable,
  InternalServerErrorException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { UploadFilesInterface } from '../../interface/uploadFiles.interface.js';
import { StoredFile } from '../../interface/storedFile.interface.js';

@Injectable()
export class S3FileStorageService implements UploadFilesInterface {
  private readonly client: S3Client;

  constructor(
    private readonly configService: ConfigService<Environmentariables>,
  ) {
    this.client = new S3Client({
      region: this.configService.getOrThrow('awsS3Region'),
      credentials: {
        accessKeyId: this.configService.getOrThrow('awsS3AccessKeyId'),
        secretAccessKey: this.configService.getOrThrow('awsS3SecretAcessKey'),
      },
    });
  }

  async uploadOneFile(
    file: Express.Multer.File,
    resourceType: Resources,
    resourceId: string,
  ) {
    const key = this.generateS3Key(file, resourceType, resourceId);
    const command = new PutObjectCommand({
      Bucket: this.configService.getOrThrow('awsS3BucketName'),
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
    });
    const url = `https://${this.configService.get('awsS3BucketName')}.s3.${this.configService.get('awsS3Region')}.amazonaws.com/${key}`;
    try {
      await this.client.send(command);
      return {
        key,
        url,
        mimeType: file.mimetype,
        size: file.size,
      } as StoredFile;
    } catch (error) {
      console.error(error);
      if (error instanceof S3ServiceException) {
        if (error.$metadata.httpStatusCode === 503) {
          throw new ServiceUnavailableException(
            'File storage is temporarily unavailable',
          );
        }
      }
      throw new InternalServerErrorException('Failed to upload file');
    }
  }

  async uploadMultipleFiles(
    files: Express.Multer.File[],
    resourceType: Resources,
    resourceId: string,
  ): Promise<StoredFile[]> {
    return Promise.all(
      files.map((file) => this.uploadOneFile(file, resourceType, resourceId)),
    );
  }

  async deleteOneFile(key: string) {
    const command = new DeleteObjectCommand({
      Bucket: this.configService.getOrThrow('awsS3BucketName'),
      Key: key,
    });
    try {
      await this.client.send(command);
    } catch (error) {
      console.error(error);
      if (error instanceof S3ServiceException) {
        if (error.$metadata.httpStatusCode === 503) {
          throw new ServiceUnavailableException(
            'File storage is temporarily unavailable',
          );
        }
      }
      throw new InternalServerErrorException('Failed to delete file');
    }
  }

  async deleteMultipleFiles(keys: string[]): Promise<void> {
    const command = new DeleteObjectsCommand({
      Bucket: this.configService.getOrThrow('awsS3BucketName'),
      Delete: {
        Objects: [
          ...keys.map((key) => ({
            Key: key,
          })),
        ],
      },
    });
    try {
      await this.client.send(command);
    } catch (error) {
      console.error(error);
      if (error instanceof S3ServiceException) {
        if (error.$metadata.httpStatusCode === 503) {
          throw new ServiceUnavailableException(
            'File storage is temporarily unavailable',
          );
        }
      }
      throw new InternalServerErrorException('Failed to delete files');
    }
  }

  private generateS3Key(
    file: Express.Multer.File,
    resourceType: Resources,
    resourceId: string,
  ) {
    const extension = extname(file.originalname ?? file.filename).toLowerCase();
    const fileName = `${randomUUID()}${extension}`;
    return `uploads/${resourceType}/${resourceId}/${fileName}`;
  }
}
