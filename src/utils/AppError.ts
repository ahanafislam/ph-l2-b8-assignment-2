import type { FieldError } from "../types";

export class AppError extends Error {
    statusCode: number;
    errors?: FieldError[] | undefined;

    constructor(message: string, statusCode: number, errors?: FieldError[]) {
        super(message);
        this.statusCode = statusCode;
        this.errors = errors;
    }
}