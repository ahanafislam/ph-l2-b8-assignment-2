import bcrypt from "bcryptjs";
import type { ISignup } from "./auth.interface";
import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";

// * For handle user registration
async function signup(payload: ISignup) {
    const { name, email, password, role } = payload;

    //* Check is this email exist or not in database
    const findUserIdWithEmail = await pool.query(
        `SELECT id FROM users WHERE email = $1`,
        [email],
    );
    
    if(findUserIdWithEmail.rows.length > 0) {
        throw new AppError("Email already registered", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
        `
        INSERT INTO users (name, email, password, role) VALUES
            ($1, $2, $3, COALESCE($4, 'attendee')) RETURNING *
    `,
        [name, email, hashedPassword, role],
    );

    delete result.rows[0].password;

    return result.rows[0];
}

const authService = {
    signup,
};

export default authService;
