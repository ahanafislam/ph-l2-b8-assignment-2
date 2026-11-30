import type { ISignup } from "./auth.interface";

export function signup(payload: ISignup) {
    const { name, email, password, role } = payload;
}