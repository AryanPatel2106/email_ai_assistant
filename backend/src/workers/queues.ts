import { Queue } from "bullmq";
import { env } from "../config/env.js";

export const bullmqConnection = {
  // used to connect to the Redis instance
  url: env.REDIS_URL,
  maxRetriesPerRequest: null,
};

const defaultJobOptions = {
  attempts: 4, // used to retry the job if it fails
  backoff: { // used to delay the retry of the job if it fails
    type: "exponential" as const,
    delay: 2000,
  },
  removeOnComplete: 100, // used to remove the job from the queue after it has been completed
  removeOnFail: 200, // used to remove the job from the queue after it has failed
};

export const syncQueue = new Queue("sync-queue", {
  connection: bullmqConnection,
  defaultJobOptions,
});

export const aiQueue = new Queue("ai-queue", {
  connection: bullmqConnection,
  defaultJobOptions,
});

export const maintenanceQueue = new Queue("maintenance-queue", {
  connection: bullmqConnection,
  defaultJobOptions,
});

export const allQueues = [syncQueue, aiQueue, maintenanceQueue];
