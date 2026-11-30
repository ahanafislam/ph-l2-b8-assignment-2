import { USER_ROLE, type FieldError } from "../../types";
import { AppError } from "../../utils/AppError";

// * :: Signup Validation ::
export function validateSignup(payload: any) {
    const { name, email, password, role } = payload ?? {};
    const errors: FieldError[] = [];

    if (typeof name !== "string" || !name.trim()) {
        errors.push({
            field: "name",
            message: "Name is required",
        });
    }

    if (typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email.trim())) {
        errors.push({
            field: "email",
            message: "Please provide valid email",
        });
    }

    if (typeof password !== "string" || password.length < 6) {
        errors.push({
            field: "password",
            message: "Password is required and it must be at list 6 characters",
        });
    }

    if (
        (role !== undefined && role !== USER_ROLE.attendee) &&
        role !== USER_ROLE.organizer
    ) {
        errors.push({
            field: "role",
            message: "Role must be between attendee or organizer"
        });
    }

    if(errors.length) throw new AppError("Validation Error", 400, errors);
    
    return {
        name: name.trim(),
        email: email.trim(),
        password,
        role
    }
}

// * :: Login Validation ::
export function validateLogin(payload: any) {
    const { email, password } = payload ?? {}; 
    const errors: FieldError[] = [];

     if (typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email.trim())) {
        errors.push({
            field: "email",
            message: "Please provide valid email",
        });
    }

    if (typeof password !== "string" || !password) {
        errors.push({
            field: "password",
            message: "Password is required",
        });
    }

 
    if(errors.length) throw new AppError("Validation Error", 400, errors);

    return {
        email: email.trim(),
        password
    }

}
