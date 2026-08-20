import { Queue } from "bullmq";
import { connection } from "../lib/bull.js";

export const LOG_QUEUE_NAME = "log-queue";

export const taskQueue = new Queue(LOG_QUEUE_NAME, {
  connection,
});