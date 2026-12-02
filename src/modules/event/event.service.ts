import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";
import type { ICreateEvent, IUpdateEvent } from "./event.interface";

// * :: Create Event Service ::
async function createEvent(payload: ICreateEvent, organizer_id: number) {
    const { title, description, category, date, location, total_seats, price } =
        payload;

    const available_seats = total_seats;

    const result = await pool.query(
        `
        INSERT INTO events
            (title, description, category, date, location, total_seats, available_seats, price, organizer_id) VALUES
            ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
    `,
        [
            title,
            description,
            category,
            date,
            location,
            total_seats,
            available_seats,
            price,
            organizer_id,
        ],
    );

    return result.rows[0];
}

// * :: GET All Events Service ::
async function getAllEvents(search?: string) {
    if (search) {
        const result = await pool.query(
            `
            SELECT * FROM events
            WHERE title ILIKE $1 OR description ILIKE $1
            ORDER BY created_at DESC, id DESC
        `,
            [`%${search}%`],
        );

        return result.rows;
    }

    const result = await pool.query(
        `SELECT * FROM events ORDER BY created_at DESC, id DESC`,
    );

    return result.rows;
}

// * :: GET Single Event Service ::
async function getSingleEventById(id: number) {
    const eventResult = await pool.query(`SELECT * FROM events WHERE id = $1`, [
        id,
    ]);

    const event = eventResult.rows[0];

    if (!event) {
        throw new AppError("Event not found", 404);
    }

    const organizerResult = await pool.query(
        `SELECT id, name, email FROM users WHERE id = $1`,
        [event.organizer_id],
    );

    // ? Decorating Event Data
    const { created_at, updated_at, ...rest } = event;

    const eventDetail = {
        ...rest,
        organizer: organizerResult.rows[0],
        created_at,
        updated_at,
    };

    return eventDetail;
}

// * :: Partially Update (PATCH) Event Service ::
async function updateEvent(
    id: number,
    organizer_id: number,
    payload: IUpdateEvent,
) {
    const { title, description, category, date, location, total_seats, price } =
        payload;

    // * Check event is exist or not
    const findEvent = await pool.query(`SELECT * FROM events WHERE id = $1`, [
        id,
    ]);
    const event = findEvent.rows[0];

    if (!event) {
        throw new AppError("Event not found", 404);
    }

    // * Check the user is owner or not
    if (event.organizer_id !== organizer_id) {
        throw new AppError("Forbidden: you can update only your event", 403);
    }

    // * Change available_sets number if need
    let available_seats = event.available_seats;

    if (total_seats !== undefined) {
        const soldResult = await pool.query(
            `
            SELECT COALESCE(SUM(tickets_booked), 0) AS sold
            FROM bookings
            WHERE event_id = $1 AND status = 'confirmed'
        `,
            [id],
        );

        const sold = Number(soldResult.rows[0].sold);

        available_seats = total_seats - sold;

        if (available_seats < 0) {
            throw new AppError(
                "total_seats can't be lower than tickets already sold",
                400,
            );
        }
    }

    // * Update the event
    const result = await pool.query(
        `
            UPDATE events SET
                title = COALESCE($1, title),
                description = COALESCE($2, description),
                category = COALESCE($3, category),
                date = COALESCE($4, date),
                location = COALESCE($5, location),
                total_seats = COALESCE($6, total_seats),
                available_seats = $7,
                price = COALESCE($8, price),
                updated_at = NOW()
            WHERE id = $9
            RETURNING *
        `,
        [
            title,
            description,
            category,
            date,
            location,
            total_seats,
            available_seats,
            price,
            id,
        ],
    );

    return result.rows[0];
}

// * :: Delete Event Service ::
async function deleteEvent(id: number, organizer_id: number) {
    // * Check event is exist or not
    const findEvent = await pool.query(`SELECT * FROM events WHERE id = $1`, [
        id,
    ]);
    const event = findEvent.rows[0];

    if (!event) {
        throw new AppError("Event not found", 404);
    }

    // * Check the user is owner or not
    if (event.organizer_id !== organizer_id) {
        throw new AppError("Forbidden: you can delete only your event", 403);
    }

    // * Block delete if any confirmed booking exists
    const confirmed = await pool.query(
        `SELECT id FROM bookings WHERE event_id = $1 AND status = 'confirmed'`,
        [id],
    );

    if (confirmed.rows.length > 0) {
        throw new AppError(
            "You can't delete this event. Because this event has confirmed bookings",
            400,
        );
    }

    // * Delete Event
    await pool.query(`DELETE FROM events WHERE id = $1`, [id]);
}

const eventService = {
    createEvent,
    getAllEvents,
    getSingleEventById,
    updateEvent,
    deleteEvent,
};

export default eventService;
