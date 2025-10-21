import express, { Express } from "express";
import postRoutes from "./api/v1/routes/postRoutes";
import {setCustomClaims} from "./api/v1/controllers/adminController";
import {
    accessLogger,
    errorLogger,
    consoleLogger,
} from "./api/v1/middleware/logger";
import errorHandler from "./api/v1/middleware/errorHandler";
import authenticate from "./api/v1/middleware/authenticate";
import setupSwagger from "./config/swagger";

const app = express();

// Logging middleware (should be applied early in the middleware stack)
if (process.env.NODE_ENV === "production") {
    // In production, log to files
    app.use(accessLogger);
    app.use(errorLogger);
} else {
    // In development, log to console for immediate feedback
    app.use(consoleLogger);
}

app.use(express.json());
app.use("/api/v1/posts", postRoutes);

app.use(errorHandler);



// Interface for health check response - defines the structure of our response object
interface HealthCheckResponse {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
}


/**
 * Health check endpoint that returns server status information
 * @returns JSON response with server health metrics
 */
app.get("/api/v1/health", (req, res) => {
    const healthData: HealthCheckResponse = {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    };

    res.json(healthData);
});

app.post("/admin/setClaims", authenticate, setCustomClaims)

// Setup Swagger
setupSwagger(app);

export default app;