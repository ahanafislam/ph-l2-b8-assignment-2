import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config/env";

export default function auth(req: Request, res: Response, next: NextFunction) {
    // * Check Token is exist or not
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        throw new AppError("Unauthorized: token is missing", 401);
    }

    const token = authHeader.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : authHeader;

    // * Verify/Decode the Token
    try {
        const decode = jwt.verify(token as string, config.jwt_secret) as JwtPayload;
        req.user = decode as JwtPayload;
        next();
    } catch {
        throw new AppError("Invalid or expired token", 401);
    }
}
