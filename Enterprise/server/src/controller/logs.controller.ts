import catchAsync from "../lib/catchAsync.js";
import { taskQueue } from "../queue/logQueue.js";
import "../queue/logWorker.js";

const registerLog = catchAsync(async (req: any, res: any) => {
  const { logs, vitals } = req.body;
  await taskQueue.add("register-log", {
    logs,
    org_id: req.org_id,
  }, {
    attempts: 3, // Number of retry attempts
  });
  res.status(200).json({ message: "Log registered successfully" });
});

const getLogs = catchAsync(async (req: any, res: any) => {
  // Here you can implement the logic to retrieve logs from a database or a file
  // For demonstration purposes, we'll just return a static response
  const logs = [
    {
      method: "GET",
      url: "/api/example",
      time: 123,
      params: {},
      query: {},
      body: {},
      error: null,
    },
    // Add more log entries as needed
  ];

  res.status(200).json({ logs });
});

export { registerLog, getLogs };
