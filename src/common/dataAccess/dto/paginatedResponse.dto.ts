import { PaginationDto } from './pagination.dto.js';

export class PaginatedResponseDto<T> {
  data: T[];
  meta: PaginationDto;
}
