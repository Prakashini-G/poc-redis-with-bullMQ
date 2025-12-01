const redis = require("../nodejs-redis-realtime-app/redis");

const markOnline = async (id) => {
  await redis.setEx(`online:${id}`, 30, "1");
};

const isOnline = async (id) => {
  return await redis.exists(`online:${id}`);
};

module.exports = { markOnline, isOnline };
