const redis = require("../redis");

module.exports = async (req, res, next) => {
  const key = `login:${req.ip}`;

  const attempts = await redis.incr(key);

  if (attempts === 1) await redis.expire(key, 60);

  if (attempts > 5)
    return res.status(429).json({ message: "Too many attempts" });

  next();
};
