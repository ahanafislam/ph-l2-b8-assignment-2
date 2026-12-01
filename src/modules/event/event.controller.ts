import type { Request, Response } from "express";
import { validateCreateEvent } from "./event.validation";
import eventService from "./event.service";
import sendResponse from "../../utils/sendResponse";

// * :: Create Event Controller ::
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

// * :: GET All Events Controller ::
async function getAllEvents(req: Request, res: Response) {
    const search =
        typeof req.query.search === "string" && req.query.search.trim()
            ? req.query.search.trim()
            : undefined;

    const events = await eventService.getAllEvents(search);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Events retrieved successfully",
        data: events,
    });
}

const eventController = {
    createEvent,
    getAllEvents,
};

export default eventController;
