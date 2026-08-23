import { createClient } from "redis";

export const redisClient = createClient({
  username: "default",
  password: "DiKhFaP9rNAzFQkdg7X5YrNcR5gOp32C",
  socket: {
    host: "pampas-joyful-crow-85551.db.redis.io",
    port: 13012,
  },
});
