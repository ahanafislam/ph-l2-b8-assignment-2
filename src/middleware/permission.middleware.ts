import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import type { Role } from "../types";

export default function permission(...roles: Role[]) {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            throw new AppError("Unauthorized", 401);
        }

        if (!roles.includes(req.user.role)) {
            throw new AppError("Forbidden: you do not have permission", 403);
        }

        next();
    };
}