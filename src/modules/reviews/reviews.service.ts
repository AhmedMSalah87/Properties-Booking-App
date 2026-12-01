import { CreateReviewDto } from './dto/createReview.dto.js';
import { CreateReviewUseCase } from './usecases/createReview.usecase.js';

export class ReviewService {
  constructor(private readonly createReviewUseCase: CreateReviewUseCase) {}

  async addReview(guestId: string, bookingId: string, data: CreateReviewDto) {
    return this.createReviewUseCase.execute(guestId, bookingId, data);
  }
}
