import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import sendResponse from "../utils/sendResponse";

export default function globalErrorHandler(
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction,
) {
    // * For Handle throw Error manually
    if (error instanceof AppError) {
        return sendResponse(res, {
            statusCode: error.statusCode,
            success: false,
            message: error.message,
            errors: error.errors,
        });
    }

    // * Log the error in terminal
    console.error(error);

    sendResponse(res, {
        statusCode: 500,
        success: false,
        message: "Internal Server Error",
    });
}