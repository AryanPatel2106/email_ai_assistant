import { app } from "./app.js";
import { pool } from "./config/database.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { redis } from "./config/redis.js";

const server = app.listen(env.PORT, () => {
  logger.info(`${env.PROJECT_NAME} API listening on port ${env.PORT}`);
});

function handleShutdown(signal: string) {
  logger.info(`Received ${signal}, shutting down...`);
  server.close(async () => {
    await pool.end();
    await redis.quit().catch(() => {});
    process.exit(0);
  });
}

process.on("SIGINT", () => handleShutdown("SIGINT")); // Handle Ctrl+C signal
process.on("SIGTERM", () => handleShutdown("SIGTERM")); // handle termination signal (e.g., from Kubernetes or Docker)
