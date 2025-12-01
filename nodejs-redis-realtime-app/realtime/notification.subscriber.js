const redis = require("../redis");

async function start() {
  const sub = redis.duplicate();
  await sub.connect();

  await sub.subscribe("notify", (msg) => {
    console.log("🔔 Notification:", msg);
  });

  console.log("✅ Subscribed to notify channel");
}

start();
