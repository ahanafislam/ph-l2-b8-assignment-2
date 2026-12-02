import type { ICreateBooking } from "./booking.interface";

async function createBooking(payload: ICreateBooking, attendee_id: number) {
    // TODO: Find the event by event_id. If not found, return 404 Not Found.
    // TODO: If the event's organizer_id equals req.user.id, return 403 Forbidden (organizers cannot book their own events).
    // TODO: If the event date has already passed, return 400 Bad Request.
    // TODO: Check if available_seats >= tickets_booked. If insufficient, return 400 Bad Request (Sold Out / Insufficient seats).
    // TODO: Calculate total_price = event.price * tickets_booked.
    // TODO: Decrement available_seats on the event and insert the booking record with status confirmed.
}

const bookingService = {
    createBooking,
};

export default bookingService;
