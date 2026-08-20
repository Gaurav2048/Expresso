import express from "express";
import { initialize } from "library/src/index.js";
import router from "./routes/index.js";
import errorMiddleware from "./middleware/errorMiddleware.js";


const ObserverMiddleware = initialize({
  apiKey: process.env.API_KEY,
  apiSecret: process.env.API_SECRET,
  logInterval: Number(process.env.LOG_INTERVAL) || undefined,
});

const app = express();
app.use(express.json());
app.use(ObserverMiddleware);
app.use("/v1", router);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use(errorMiddleware);

export default app;