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

const bookingController = {
    createBooking,
};

export default bookingController;