import express, {
    type Application,
    type Request,
    type Response,
} from "express";
import cors from "cors";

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

export default app;
