import { Redis } from 'ioredis';
import { env } from "./env.js";
import { logger } from "./logger.js";

export const redis = new Redis(env.REDIS_URL, {
    maxRetriesPerRequest: null,
    lazyConnect: true,
    connectTimeout: 2000,
    retryStrategy: () => null,
}); 

redis.on('error', (err: Error) => {
    logger.warn(`Redis connection error: ${err.message}`);
});

export async function checkRedisConnection(): Promise<boolean> {
    try {
        const reply = await redis.ping();
        return reply === 'PONG';
    } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        logger.error(`Redis health check failed: ${message}`);
        return false;
    }
}