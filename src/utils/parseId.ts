import { AppError } from "./AppError";

export default function parseId(value: unknown): number {
    const id = Number(value);

    if(!Number.isInteger(id) || id <= 0) {
        throw new AppError("Invalid id", 400);
    }
    
    return id;
}