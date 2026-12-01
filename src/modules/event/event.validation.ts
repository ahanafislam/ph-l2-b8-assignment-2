import type { FieldError } from "../../types";
import { AppError } from "../../utils/AppError";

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
