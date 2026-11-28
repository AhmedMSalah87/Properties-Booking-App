import {
  ArgumentMetadata,
  BadRequestException,
  PipeTransform,
} from '@nestjs/common';

export class MinFilesPipe implements PipeTransform {
  constructor(private readonly minCount: number) {}
  transform(files: Express.Multer.File[]) {
    if (!files || files.length < this.minCount) {
      throw new BadRequestException(
        `At least ${this.minCount} files are rquired`,
      );
    }
  }
}
