const redis = require("redis");

const redisUrl = process.env.REDIS_URL || "redis://localhost:6379";
const client = redis.createClient({ url: redisUrl });

client.on("error", (err) => console.error("Redis Client Error", err));

const connectRedis = async () => {
  try {
    if (!client.isOpen) await client.connect();
    console.log("Redis connected");
  } catch (err) {
    console.warn("Redis connection failed", err.message);
  }
};

module.exports = { client, connectRedis };
