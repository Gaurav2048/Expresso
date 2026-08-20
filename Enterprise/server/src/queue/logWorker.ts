// worker.ts
import { Worker } from "bullmq";
import { connection } from "../lib/bull.js";
import { LOG_QUEUE_NAME } from "./logQueue.js";
import insertLogs from "../tasks/insertLog.js";

const worker = new Worker(
  LOG_QUEUE_NAME,
  async (job) => {
    try {
        if (job.name === "register-log") {
      const { logs, org_id } = job.data;
      await insertLogs(logs, org_id);
    }} catch (error) {   
        console.error("Error processing job:", error);
    }
  },
  {
    connection,
  }
);