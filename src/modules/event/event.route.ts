import { Router } from "express";
import auth from "../../middleware/auth.middleware";
import permission from "../../middleware/permission.middleware";
import { USER_ROLE } from "../../types";
import eventController from "./event.controller";

const router = Router();

// * /api/v1/events
router.post(
    "/",
    auth,
    permission(USER_ROLE.organizer),
    eventController.createEvent,
);

const eventRoutes = router;

export default eventRoutes;
