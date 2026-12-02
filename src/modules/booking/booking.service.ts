import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";
import type { ICreateBooking } from "./booking.interface";

// * :: Create Booking Service ::
async function createBooking(payload: ICreateBooking, attendee_id: number) {
    const { event_id, tickets_booked } = payload;

    // * Find the event by event_id. If not found, return 404 Not Found.
    const findEvent = await pool.query(`SELECT * FROM events WHERE id = $1`, [
        event_id,
    ]);
    const event = findEvent.rows[0];

    if (!event) {
        throw new AppError("Event not found", 404);
    }

    //* If the event's organizer_id equals req.user.id,
    //* return 403 Forbidden (organizers cannot book their own events).
    if (event.organizer_id === attendee_id) {
        throw new AppError("You can't book your own event", 403);
    }

    // * If the event date has already passed, return 400 Bad Request.
    if (new Date(event.date) < new Date()) {
        throw new AppError(
            "Sorry! Booking is Not possible, Event already passed",
            400,
        );
    }

    // * Check Available seats exist or not
    if (event.available_seats < tickets_booked) {
        throw new AppError(
            "Event's Tickets Sold Out or Insufficient available seats for this event",
            400,
        );
    }

    // * Calculate total_price
    const total_price = Number(event.price) * tickets_booked;

    // * Decrement available_seats on the event
    await pool.query(
        `
            UPDATE events
            SET available_seats = available_seats - $1, updated_at = NOW()
            WHERE id = $2
        `,
        [tickets_booked, event_id],
    );

    //* Insert the booking record with status confirmed.
    const result = await pool.query(
        `
            INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price)
            VALUES ($1, $2, $3, $4) RETURNING * 
        `,
        [event_id, attendee_id, tickets_booked, total_price],
    );

    return result.rows[0];
}

// * :: GET User's self Bookings Service ::
async function getUserBookings(user_id: number) {
    const result = await pool.query(
        `
            SELECT
                b.id,
                b.tickets_booked,
                b.total_price,
                b.status,
                b.created_at,
                e.id AS event_id,
                e.title,
                e.date,
                e.location
            FROM bookings b
            JOIN events e ON e.id = b.event_id
            WHERE b.attendee_id = $1
            ORDER BY b.created_at DESC, b.id DESC
        `,
        [user_id],
    );

    // * Decorate Data
    const data = result.rows.map((row) => ({
        id: row.id,
        event: {
            id: row.event_id,
            title: row.title,
            date: row.date,
            location: row.location,
        },
        tickets_booked: row.tickets_booked,
        total_price: row.total_price,
        status: row.status,
        created_at: row.created_at,
    }));

    return data;
}

// * :: Cancel Booking Service ::
async function cancelBooking(id: number, user_id: number) {
    // * Check Booking is exist or not
    const findBooking = await pool.query(
        `SELECT * FROM bookings WHERE id = $1`,
        [id],
    );
    const booking = findBooking.rows[0];

    if (!booking) {
        throw new AppError("Booking not found", 404);
    }

    // * Check Booking Owner
    if (booking.attendee_id !== user_id) {
        throw new AppError(
            "Forbidden: You only can change your own booking",
            403,
        );
    }

    // * Check is Booking is Already Cancelled
    if (booking.status === "cancelled") {
        throw new AppError("Booking is already cancelled", 409);
    }

    // * Check Event date are already passed or not
    const findEvent = await pool.query(
        `SELECT date FROM events WHERE id = $1`,
        [booking.event_id],
    );
    const event = findEvent.rows[0];

    if (new Date(event.date) < new Date()) {
        throw new AppError(
            "Cannot be cancelled after the event has started or passed",
            400,
        );
    }

    // * Cancel the booking
    const result = await pool.query(
        `
            UPDATE bookings
            SET status = 'cancelled', updated_at = NOW()
            WHERE id = $1
            RETURNING *
        `,
        [id],
    );

    // * Restore available sets
    await pool.query(
        `
            UPDATE events
            SET available_seats = available_seats + $1, updated_at = NOW()
            WHERE id = $2
        `,
        [booking.tickets_booked, booking.event_id],
    );
    
    return result.rows[0];
}

const bookingService = {
    createBooking,
    getUserBookings,
    cancelBooking,
};

export default bookingService;
