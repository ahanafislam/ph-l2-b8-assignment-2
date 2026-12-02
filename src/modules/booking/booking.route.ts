import { Router } from "express";
import auth from "../../middleware/auth.middleware";
import bookingController from "./booking.controller";
import permission from "../../middleware/permission.middleware";

const router = Router();

// * Book Event Tickets : /api/v1/bookings
router.post(
    "/",
    auth,
    permission("organizer", "attendee"),
    bookingController.createBooking,
);

// * GET User's Self Bookings: /api/v1/bookings
router.get("/", auth, bookingController.getUserBookings);

// * Cancel Booking (PATCH) /api/v1/bookings/:id/cancel
router.patch("/:id/cancel", auth, bookingController.cancelBooking);

const bookingRoutes = router;

export default bookingRoutes;
