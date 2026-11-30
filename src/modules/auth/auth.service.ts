import bcrypt from "bcryptjs";
import jwt, { type SignOptions } from "jsonwebtoken";
import type { ILogin, ISignup } from "./auth.interface";
import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";
import config from "../../config/env";

// * :: User Registration Service ::
async function signup(payload: ISignup) {
    const { name, email, password, role } = payload;

    //* Check is this email exist or not in database
    const findUserIdWithEmail = await pool.query(
        `SELECT id FROM users WHERE email = $1`,
        [email],
    );

    if (findUserIdWithEmail.rows.length > 0) {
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

// * :: User Login Service ::
async function login(payload: ILogin) {
    // * Check user is exist or not
    const { email, password } = payload;

    const user = await pool.query(
        `
        SELECT *
        FROM users
        WHERE email = $1
    `,
        [email],
    );

    if (user.rowCount === 0) {
        throw new AppError("Invalid email or password", 401);
    }

    // ** Check password is match or not
    const matchPassword = await bcrypt.compare(password, user.rows[0].password);

    if (!matchPassword) {
        throw new AppError("Invalid email or password", 401);
    }

    // * If all pass then generate the jwt token
    const jwtPayload = {
        id: user.rows[0].id,
        role: user.rows[0].role,
    };
    
    const accessToken = jwt.sign(
        jwtPayload,
        config.jwt_secret,
        {
            expiresIn: config.jwt_expires_in
        } as SignOptions
    );

    const data = {
        token: accessToken,
        user: {
            id: user.rows[0].id,
            name: user.rows[0].name,
            email: user.rows[0].email,
            role: user.rows[0].role,
        }
    }
    
    return data;
}

const authService = {
    signup,
    login,
};

export default authService;
