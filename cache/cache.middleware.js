const redis = require("../redis");

module.exports = async (req, res, next) => {
  const key = req.originalUrl;

  const data = await redis.get(key);
  if (data) return res.json(JSON.parse(data));

  const send = res.json.bind(res);

  res.json = async (body) => {
    await redis.setEx(key, 30, JSON.stringify(body));
    send(body);
  };

  next();
};
