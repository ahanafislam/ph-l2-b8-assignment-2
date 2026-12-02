import type { Request, Response } from "express";
import bookingService from "./booking.service";
import { validateCreateBooking } from "./booking.validation";
import sendResponse from "../../utils/sendResponse";

// * :: Create Booking Controller ::
async function createBooking(req: Request, res: Response) {
    const payload = validateCreateBooking(req.body);
    const booking = await bookingService.createBooking(payload, req.user!.id);

    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: "Tickets booked successfully",
        data: booking,
    });
}

// * :: GET User's Self Bookings ::
async function getUserBookings(req: Request, res: Response) {
    const bookings = await bookingService.getUserBookings(req.user!.id);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Bookings retrieved successfully",
        data: bookings,
    });
}

const bookingController = {
    createBooking,
    getUserBookings
};

export default bookingController;