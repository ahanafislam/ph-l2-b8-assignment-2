import type { Request, Response } from "express";
import bookingService from "./booking.service";
import { validateCreateBooking } from "./booking.validation";
import sendResponse from "../../utils/sendResponse";
import parseId from "../../utils/parseId";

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

// * :: GET User's Self Bookings Controller ::
async function getUserBookings(req: Request, res: Response) {
    const bookings = await bookingService.getUserBookings(req.user!.id);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Bookings retrieved successfully",
        data: bookings,
    });
}

// * :: Cancel Booking Controller ::
async function cancelBooking(req: Request, res: Response) {
    const id = parseId(req.params.id);
    const booking = await bookingService.cancelBooking(id, req.user!.id);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Booking cancelled successfully",
        data: booking,
    });
}

const bookingController = {
    createBooking,
    getUserBookings,
    cancelBooking,
};

export default bookingController;
