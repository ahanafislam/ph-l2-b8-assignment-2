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

    // * This is for if user make any syntax error in JSON body
    if (error instanceof SyntaxError && "body" in error) {
        return sendResponse(res, {
            statusCode: 400,
            success: false,
            message: "Invalid JSON body",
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
