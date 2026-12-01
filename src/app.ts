import express, {
    type Application,
    type Request,
    type Response,
} from "express";
import cors from "cors";
import globalErrorHandler from "./middleware/error.middleware";
import authRoutes from "./modules/auth/auth.route";
import eventRoutes from "./modules/event/event.route";

const app: Application = express();

const corsOptions = {
    origin: ["http://localhost:3000"],
    optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "This a api project of an Event & Ticket Booking Platform.",
    });
});

// * Auth Routes
app.use("/api/v1/auth", authRoutes);

// * Event Routes
app.use("/api/v1/events", eventRoutes);

app.use(globalErrorHandler);

export default app;
