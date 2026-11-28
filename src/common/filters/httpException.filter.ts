import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const request = host.switchToHttp().getRequest<Request>();
    const response = host.switchToHttp().getResponse<Response>();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const requestId = request.headers['x-request-id'];

    if (exception instanceof Error) {
      this.logger.error(
        `${request.method} ${request.originalUrl} status=${status} requestId=${requestId}`,
        exception.stack,
      );
    } else {
      this.logger.error(`Unknown exception requestId=${requestId}`);
    }

    const exceptionResponse =
      exception instanceof HttpException
        ? exception.getResponse()
        : 'Internal server error';
    let message: string | string[] = 'Internal server error';
    if (typeof exceptionResponse === 'string') {
      message = exceptionResponse;
    } else if (
      typeof exceptionResponse === 'object' &&
      'message' in exceptionResponse
    ) {
      const responseMessage = exceptionResponse.message;
      if (
        typeof responseMessage === 'string' ||
        Array.isArray(responseMessage)
      ) {
        message = responseMessage;
      }
    }

    response.status(status).json({
      statusCode: status,
      message,
      requestId,
    });
  }
}
