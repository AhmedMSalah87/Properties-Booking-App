import {
  Body,
  Controller,
  Param,
  ParseUUIDPipe,
  Post,
  Req,
} from '@nestjs/common';
import { ReviewService } from './reviews.service.js';
import { Authorize } from '../../common/decorators/role.decorator.js';
import { Roles } from '../../common/constants/enums/role.enum.js';
import { CreateReviewDto } from './dto/createReview.dto.js';
import type { Request } from 'express';

@Controller()
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Post('bookings/:id/review')
  @Authorize(Roles.GUEST)
  async addReview(
    @Param('id', ParseUUIDPipe) bookingId: string,
    @Body() body: CreateReviewDto,
    @Req() req: Request,
  ) {
    return await this.reviewService.addReview(req.user?.id!, bookingId, body);
  }
}
