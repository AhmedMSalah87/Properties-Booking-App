import { Injectable } from '@nestjs/common';
import { Mailer } from '@nestjs/mail';
import { BookingConfirmationMail } from './mails/bookingConfirmation.mail.js';
import { BookingConfirmationData } from './interfaces/bookingConfirmation.interface.js';

@Injectable()
export class NotificationService {
  constructor(private readonly mailer: Mailer) {}

  async sendBookingConfirmationMail(
    email: string,
    data: BookingConfirmationData,
  ) {
    await this.mailer.send(BookingConfirmationMail, { to: email, data });
  }
}
