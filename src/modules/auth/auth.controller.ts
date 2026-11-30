import type { Request, Response } from "express";
import { validateLogin, validateSignup } from "./auth.validation";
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
async function login(req: Request, res: Response) {
    const payload = validateLogin(req.body);
    const data = await authService.login(payload);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Login successful",
        data: data,
    });
}

const authController = {
    signup,
    login,
};

export default authController;
