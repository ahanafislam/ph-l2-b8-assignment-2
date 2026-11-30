import type { Response } from "express";
import type { FieldError } from "../types";

export interface IResponse<T> {
    statusCode: number;
    success: boolean;
    message: string;
    data?: T; 
    errors?: FieldError[] | undefined;
}

export default function sendResponse<T>(res: Response, responseData: IResponse<T>) {
    const { statusCode, success, message, data, errors } = responseData;

    res.status(statusCode).json({
        success: success,
        message: message,
        ...(data !== undefined && { data }),
        ...(errors !== undefined && { errors }),
    });
}