import { Router } from "express";
import auth from "../../middleware/auth.middleware";
import permission from "../../middleware/permission.middleware";
import { USER_ROLE } from "../../types";
import eventController from "./event.controller";

const router = Router();

// * Create Event: /api/v1/events
router.post(
    "/",
    auth,
    permission(USER_ROLE.organizer),
    eventController.createEvent,
);

// * GET All Events: /api/v1/events
router.get("/", eventController.getAllEvents);

// * GET Single Event By Id: /api/v1/events/:id
router.get("/:id", eventController.getSingleEventById);

// * PATCH Event /api/v1events/:id
router.patch(
    "/:id",
    auth,
    permission(USER_ROLE.organizer),
    eventController.updateEvent,
);

// * DELETE Event /api/v1/events/:id
router.delete(
    "/:id",
    auth,
    permission(USER_ROLE.organizer),
    eventController.deleteEvent,
);

const eventRoutes = router;

export default eventRoutes;
