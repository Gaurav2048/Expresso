// redis-test.ts

import "dotenv/config";
import { Redis } from "@upstash/redis";

const redis = new Redis({
  url: process.env.REDIS_SERVER_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

await redis.set("test", "hello");

console.log(await redis.get("test"));