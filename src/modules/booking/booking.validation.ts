import type { FieldError } from "../../types";
import { AppError } from "../../utils/AppError";
import type { ICreateBooking } from "./booking.interface";

// * :: Create Booking Validation ::
export function validateCreateBooking(payload: any): ICreateBooking {
    const { event_id, tickets_booked } = payload ?? {};
    const errors: FieldError[] = [];

    if (!Number.isInteger(event_id) || event_id <= 0) {
        errors.push({ field: "event_id", message: "Must be a positive integer" });
    }

    if (!Number.isInteger(tickets_booked) || tickets_booked <= 0) {
        errors.push({ field: "tickets_booked", message: "Must be at least 1" });
    }

    if (errors.length) throw new AppError("Validation Error", 400, errors);

    return { event_id, tickets_booked };
}