import { BookingConfirmationData } from '../interfaces/bookingConfirmation.interface.js';

export function bookingConfirmationTemplate(data: BookingConfirmationData) {
  return `
        <h1>Booking Confirmed!</h1>
        <p>Hello ${data.customerName}</p>
        <p>Your booking ID: ${data.bookingId}</p>
      `;
}
