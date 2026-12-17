import { Router, type Request, type Response } from 'express';
import { env } from '../config/env.js';
import { checkDatabaseConnection } from '../config/database.js';
import { checkRedisConnection } from '../config/redis.js';

export const healthRouter = Router();

healthRouter.get("/health", async (_req: Request, res: Response): Promise<void> => {
    const [dbOk, redisOk] = await Promise.all([
        checkDatabaseConnection(),
        checkRedisConnection()
    ]);

    const isHealthy = dbOk && redisOk;

    res.status(isHealthy ? 200 : 503).json({
        status: isHealthy ? "ok" : "degraded",
        database: dbOk ? "connected" : "error",
        redis: redisOk ? "connected" : "error",
        environment: env.APP_ENV,
    });
});