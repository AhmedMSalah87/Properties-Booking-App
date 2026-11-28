import {
  BadRequestException,
  CallHandler,
  ConflictException,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { concatMap, Observable, of } from 'rxjs';
import { IdempotencyService } from '../idempotency.service.js';
import { IdempotencyStatus } from '../enums/status.enum.js';
import argon from 'argon2';
import { RequestFingerPrint } from '../interfaces/requestFingerPrint.interface.js';

@Injectable()
export class IdempotencyInterceptor implements NestInterceptor {
  constructor(private readonly idempotencyService: IdempotencyService) {}
  async intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();
    const userId = request.user?.id!;
    const idempotencyKey = request.headers['idempotency-key'] as string;
    if (!idempotencyKey) {
      throw new BadRequestException('Idempotency key is missing');
    }
    const requestFingerPrint = {
      method: request.method,
      path: request.path,
      body: request.body,
    } satisfies RequestFingerPrint;

    const result = await this.idempotencyService.findByKey(
      idempotencyKey,
      userId,
    );

    if (!result) {
      await this.idempotencyService.create(
        userId,
        idempotencyKey,
        requestFingerPrint,
      );
    }

    if (result) {
      const compareHashedRequest = await argon.verify(
        result.requestHash,
        JSON.stringify(requestFingerPrint),
      );
      if (!compareHashedRequest) {
        throw new ConflictException(
          'Idempotency key was already used with a different request',
        );
      }
      if (
        result.status === IdempotencyStatus.PROCESSING &&
        compareHashedRequest
      ) {
        throw new ConflictException('Request is still processing');
      }
      if (
        result.status === IdempotencyStatus.COMPLETED &&
        compareHashedRequest
      ) {
        response.status(result.responseStatus as number);
        return of(result.responseBody);
      }
    }

    return next.handle().pipe(
      // implemeny logic to store response in idempotencykey table
      concatMap(async (data) => {
        // data is the response body emitted by controller
        await this.idempotencyService.saveResponse(
          idempotencyKey,
          userId,
          response.statusCode,
          data,
        );
        return data; // important so nestjs send response to client or it will return undefined
      }),
    );
  }
}
