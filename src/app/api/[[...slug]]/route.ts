import { Elysia } from "elysia";
import { nanoid } from "nanoid";
import { redis } from "@/lib/redis/client";

const rooms = new Elysia({ prefix: "/room" }).post("/create", async () => {
  const roomId = nanoid();

  await redis.hset(`room:${roomId}`, {
    users: [],
    createdAt: Date.now(),
  });

  await redis.expire(`room:${roomId}`, 60 * 10); // 10 minutes

  return { roomId };
});

const app = new Elysia({ prefix: "/api" }).use(rooms);

export type app = typeof app;

export const GET = app.fetch;
export const POST = app.fetch;
