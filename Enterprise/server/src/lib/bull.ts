import dotenv from "dotenv";
dotenv.config();
import { Redis } from "ioredis";

const connection = new Redis(process.env.REDIS_SERVER_URL!, {
    maxRetriesPerRequest: null,
});

connection.on("connect", () => console.log("CONNECTED"));
connection.on("ready", () => console.log("READY"));
connection.on("close", () => console.log("CLOSED"));
connection.on("reconnecting", () => console.log("RECONNECTING"));
connection.on("error", (err) => console.error("ERROR:", err));

export {
    connection
}