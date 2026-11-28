import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import {
  MailConnectionError,
  MailError,
  MailMessageError,
  MailProviderError,
  MailRecipientsRejectedError,
  MailSmtpError,
  MailTemplateError,
  MailTimeoutError,
} from '@nestjs/mail';
import { Request, Response } from 'express';

@Catch(MailError)
export class MailExceptionFilter implements ExceptionFilter {
  catch(exception: MailError, host: ArgumentsHost) {
    const request = host.switchToHttp().getRequest<Request>();
    const response = host.switchToHttp().getResponse<Response>();
    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'An unexpected error occurred while sending the email.';
    let details: Record<string, unknown> | undefined;

    if (exception instanceof MailMessageError) {
      status = HttpStatus.BAD_REQUEST;
      message = exception.message;
      details = { field: exception.field };
    } else if (exception instanceof MailRecipientsRejectedError) {
      status = HttpStatus.UNPROCESSABLE_ENTITY;
      message = 'One or more recipient email addresses were rejected.';
      details = { rejected: exception.rejected, smtpCode: exception.code };
    } else if (exception instanceof MailTemplateError) {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Email template rendering failed.';
    } else if (exception instanceof MailProviderError) {
      status = exception.permanent
        ? HttpStatus.BAD_GATEWAY
        : HttpStatus.SERVICE_UNAVAILABLE;
      message = 'Upstream email provider failed to process the request.';
    } else if (
      exception instanceof MailSmtpError ||
      exception instanceof MailTimeoutError ||
      exception instanceof MailConnectionError
    ) {
      status = exception.permanent
        ? HttpStatus.BAD_GATEWAY
        : HttpStatus.SERVICE_UNAVAILABLE;
      message = exception.permanent
        ? 'Mail server permanently rejected the message.'
        : 'Mail service is temporarily unavailable. Please try again later.';
    }

    response.status(status).json({
      statusCode: status,
      error: exception.name,
      message,
      ...(details && { details }),
      path: request.url,
    });
  }
}
