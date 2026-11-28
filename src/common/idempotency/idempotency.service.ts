import { InjectRepository } from '@nestjs/typeorm';
import { IdempotencyKey } from './entities/idempotencyKey.entity.js';
import { Repository } from 'typeorm';
import argon from 'argon2';
import { RequestFingerPrint } from './interfaces/requestFingerPrint.interface.js';
import canonicalize from 'canonicalize';
import { IdempotencyStatus } from './enums/status.enum.js';
import { Injectable } from '@nestjs/common';

@Injectable()
export class IdempotencyService {
  constructor(
    @InjectRepository(IdempotencyKey)
    private readonly idempotencyRepo: Repository<IdempotencyKey>,
  ) {}

  async create(userId: string, key: string, request: RequestFingerPrint) {
    const jsonRequest = JSON.stringify(request);
    const sortedRequest = canonicalize(jsonRequest);
    const hashedRequest = await argon.hash(sortedRequest!); //hash function operates on data such as strings or buffers, not JavaScript objects directly
    return this.idempotencyRepo.save({
      key,
      user: { id: userId },
      requestHash: hashedRequest,
    });
  }

  async findByKey(key: string, userId: string) {
    return this.idempotencyRepo.findOneBy({ key, user: { id: userId } });
  }

  async updateStatus(key: string, userId: string, status: IdempotencyStatus) {
    return this.idempotencyRepo.update(
      { key, user: { id: userId } },
      { status },
    );
  }

  async saveResponse(
    key: string,
    userId: string,
    responseStatus: number,
    responseBody: Record<string, unknown>,
  ) {
    return this.idempotencyRepo.update(
      { key, user: { id: userId }, status: IdempotencyStatus.PROCESSING },
      { responseStatus, responseBody, status: IdempotencyStatus.COMPLETED },
    );
  }
}
