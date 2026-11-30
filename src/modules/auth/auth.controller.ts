import type { Request, Response } from "express";
import { validateSignup } from "./auth.validation";
import authService from "./auth.service";
import sendResponse from "../../utils/sendResponse";

// * User Registration
async function signup(req: Request, res: Response) {
    const payload = validateSignup(req.body);
    const user = await authService.signup(payload);

    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: "User registered successfully",
        data: user,
    });
}

// * User Login
async function login(req: Request, res: Response) {}

const authController = {
    signup,
    login,
};

export default authController;
