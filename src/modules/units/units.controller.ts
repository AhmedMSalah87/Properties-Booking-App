import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseFilePipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { UnitService } from './units.service.js';
import { Authorize } from '../../common/decorators/role.decorator.js';
import { Roles } from '../../common/constants/enums/role.enum.js';
import { CreateUnitDto } from './dto/createUnit.dto.js';
import type { Request } from 'express';
import { FilesInterceptor } from '@nestjs/platform-express';
import { FileSignatureValidator } from '../../common/validators/fileSignature.validator.js';
import { MinFilesPipe } from '../../common/pipes/minFiles.pipe.js';
import { DeletePhotoDto } from './dto/deletePhoto.dto.js';
import { Public } from '../../common/decorators/public.decorator.js';
import { FindAllUnitsDto } from './dto/findAllUnits.dto.js';
import { UpdateUnitDto } from './dto/updateUnit.dto.js';

@Controller('units')
@Authorize(Roles.HOST)
export class UnitController {
  constructor(private readonly unitService: UnitService) {}

  @Post()
  async createUnit(@Body() data: CreateUnitDto, @Req() req: Request) {
    return await this.unitService.createUnit(data, req.user?.id!);
  }

  @Post(':id/photos')
  @UseInterceptors(
    FilesInterceptor('images', 10, { limits: { fileSize: 2 * 1024 * 1024 } }),
  )
  async uploadPhotos(
    @UploadedFiles(
      new MinFilesPipe(3),
      new ParseFilePipe({ validators: [new FileSignatureValidator()] }),
    )
    images: Express.Multer.File[],
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: Request,
  ) {
    return await this.unitService.uploadPhotos(images, id, req.user?.id!);
  }

  @Delete(':id/photos')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deletePhoto(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: DeletePhotoDto,
    @Req() req: Request,
  ) {
    return await this.unitService.deletePhoto(id, data.key, req.user?.id!);
  }

  @Get(':id')
  @Public()
  async findUnitById(@Param('id') id: string) {
    return await this.unitService.findUnitById(id);
  }

  @Get('my-units')
  @Authorize(Roles.HOST)
  async findAllUnitsPerHost(
    @Query() query: FindAllUnitsDto,
    @Req() req: Request,
  ) {
    return await this.unitService.findAllUnitsPerHost(req.user?.id!, query);
  }

  @Patch(':id')
  @Authorize(Roles.HOST)
  async updateUnit(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateUnitDto,
    @Req() req: Request,
  ) {
    return await this.unitService.updateUnit(id, body, req.user?.id!);
  }
}
