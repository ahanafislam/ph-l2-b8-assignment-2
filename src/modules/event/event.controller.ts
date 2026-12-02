import type { Request, Response } from "express";
import { validateCreateEvent, validateUpdateEvent } from "./event.validation";
import eventService from "./event.service";
import sendResponse from "../../utils/sendResponse";
import parseId from "../../utils/parseId";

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

// * :: GET Single By ID Controller ::
async function getSingleEventById(req: Request, res: Response) {
    const id = parseId(req.params.id);
    const event = await eventService.getSingleEventById(id);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Event retrieved successfully",
        data: event,
    });
}

// * :: Update Event (PATCH) Controller ::
async function updateEvent(req: Request, res: Response) {
    const id = parseId(req.params.id);
    const payload = validateUpdateEvent(req.body);
    const event = await eventService.updateEvent(id, req.user!.id, payload);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Event updated successfully",
        data: event,
    });
}

// * :: DELETE Event Controller ::
async function deleteEvent(req: Request, res: Response) {
    const id = parseId(req.params.id);

    await eventService.deleteEvent(id, req.user!.id);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Event deleted successfully",
        data: null,
    });
}

const eventController = {
    createEvent,
    getAllEvents,
    getSingleEventById,
    updateEvent,
    deleteEvent,
};

export default eventController;
