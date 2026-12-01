import { Mailable, MailContent, MailRenderContext } from '@nestjs/mail';
import { BookingConfirmationData } from '../interfaces/bookingConfirmation.interface.js';
import { bookingConfirmationTemplate } from '../templates/bookingConfirmation.template.js';

export class BookingConfirmationMail implements Mailable<BookingConfirmationData> {
  render(
    data: BookingConfirmationData,
    context: MailRenderContext,
  ): MailContent {
    return {
      subject: 'Booking Confirmation',
      html: bookingConfirmationTemplate(data),
    };
  }
}
