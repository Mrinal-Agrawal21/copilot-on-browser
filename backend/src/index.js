import express from "express";
import logger from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors";
import errorMiddleware from "./utils/errorHandler.js";
import { notFound } from "./utils/responseHandler.js";
import Router from "./routes/index.js";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(logger("tiny"));
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());
app.set("trust proxy", true);

// handling Routes
app.use("/api/v1", Router);

// handling 404 not found
app.use((req, res) => {
  return notFound(res, {
    ip: req.ip,
    method: req.method,
    url: `${req.protocol}://${req.get("host")}${req.originalUrl} `,
  });
});

// handling errors
app.use(errorMiddleware);

export default app;