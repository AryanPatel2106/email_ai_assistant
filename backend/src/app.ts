import cors from "cors";
import express from "express";
import helmet from "helmet"; // used to secure the app by setting various HTTP headers
import { env } from "./config/env.js";

// routes
import { healthRouter } from "./routes/health.route.js";

export const app = express();

app.use(helmet());
app.use(
    cors({
        origin: env.FRONTEND_URL,
        credentials: true,
    }),
);
app.use(express.json({ limit: "1mb" }));

// use routes
app.use(env.API_V1_PREFIX, healthRouter);