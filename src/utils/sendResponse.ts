import type { Response } from "express";

export interface IResponse<T> {
    statusCode: number;
    success: boolean;
    message: string;
    data?: T; 
    error?: any;
}

export default function sendResponse<T>(res: Response, responseData: IResponse<T>) {
    const { statusCode, success, message, data, error } = responseData;

    res.status(statusCode).json({
        success: success,
        message: message,
        ...(data !== undefined && { data }),
        ...(error !== undefined && { error }),
    });
}