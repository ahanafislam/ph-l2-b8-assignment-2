import type { FieldError } from "../../types";
import { AppError } from "../../utils/AppError";
import type { IUpdateEvent } from "./event.interface";

// * :: Create Event Validation ::
export function validateCreateEvent(payload: any) {
    const { title, description, category, date, location, total_seats, price } =
        payload ?? {};
    const errors: FieldError[] = [];

    if (typeof title !== "string" || !title.trim()) {
        errors.push({ field: "title", message: "Title is required" });
    }

    if (typeof description !== "string" || !description.trim()) {
        errors.push({
            field: "description",
            message: "Description is required",
        });
    }

    if (typeof category !== "string" || !category.trim()) {
        errors.push({ field: "category", message: "Category is required" });
    }

    if (typeof location !== "string" || !location.trim()) {
        errors.push({ field: "location", message: "Location is required" });
    }

    if (typeof date !== "string" || isNaN(Date.parse(date))) {
        errors.push({ field: "date", message: "Please provide valid date. It's required" });
    }

    if (!Number.isInteger(total_seats) || total_seats <= 0) {
        errors.push({
            field: "total_seats",
            message: "Must be an integer greater than 0",
        });
    }

    if (typeof price !== "number" || !Number.isFinite(price) || price < 0) {
        errors.push({ field: "price", message: "Must be 0 or greater" });
    }

    if (errors.length) throw new AppError("Validation Error", 400, errors);

    return {
        title: title.trim(),
        description: description.trim(),
        category: category.trim(),
        date,
        location: location.trim(),
        total_seats,
        price,
    };
}

// * :: Update Event Validation ::
export function validateUpdateEvent(payload: any): IUpdateEvent {
    const body = payload ?? {};
    const errors: FieldError[] = [];
    const data: IUpdateEvent = {};

    const stringKeys = ["title", "description", "category", "location"] as const;

    stringKeys.forEach((value) => {
        if (body[value] !== undefined) {
            if (typeof body[value] !== "string" || !body[value].trim()) {
                errors.push({ field: value, message: `${value} must be a non-empty string` });
            } else {
                data[value] = body[value].trim();
            }
        }
    });

    if (body.date !== undefined) {
        if (typeof body.date !== "string" || isNaN(Date.parse(body.date))) {
            errors.push({ field: "date", message: "Valid date is required" });
        } else {
            data.date = body.date;
        }
    }

    if (body.total_seats !== undefined) {
        if (!Number.isInteger(body.total_seats) || body.total_seats <= 0) {
            errors.push({ field: "total_seats", message: "Must be an integer greater than 0" });
        } else {
            data.total_seats = body.total_seats;
        }
    }

    if (body.price !== undefined) {
        if (typeof body.price !== "number" || !Number.isFinite(body.price) || body.price < 0) {
            errors.push({ field: "price", message: "Must be 0 or greater" });
        } else {
            data.price = body.price;
        }
    }

    if (errors.length === 0 && Object.keys(data).length === 0) {
        errors.push({ field: "body", message: "At least one field is required" });
    }

    if (errors.length) throw new AppError("Validation Error", 400, errors);

    return data;
}