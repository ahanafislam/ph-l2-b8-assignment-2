import type { Request, Response } from "express";
import { validateCreateEvent } from "./event.validation";
import eventService from "./event.service";
import sendResponse from "../../utils/sendResponse";

async function createEvent(req: Request, res: Response) {
    const payload = validateCreateEvent(req.body);
    const eventData = await eventService.createEvent(payload, req.user!.id);

    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: "Event created successfully",
        data: eventData,
    });
}

const eventController = {
    createEvent,
};

export default eventController;
