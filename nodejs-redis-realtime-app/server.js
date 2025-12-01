const express = require("express");
const redis = require("./redis");
const rateLimiter = require("./middleware/rateLimiter");
const { markOnline, isOnline } = require("../presence/presence");
const { sendEmailToQueue } = require("./queue/email.queue");


const app = express();
app.use(express.json());

// Publish notification
app.post("/notify", async (req, res) => {
  const { message } = req.body;

  await redis.publish("notify", message);
  res.json({ success: true, message: "Published" });
});

// Add email job
app.post("/email", async (req, res) => {
  await redis.lPush("email-queue", JSON.stringify({ to: "user@test.com", body: "Hello" }));
  res.json({ success: true });
});

app.post("/login", rateLimiter, (req, res) => {
  res.json({ message: "Login success" });
});


app.post("/online/:id", async (req, res) => {
  await markOnline(req.params.id);
  res.json({ online: true });
});

// Check online status
app.get("/status/:id", async (req, res) => {
  const status = await isOnline(req.params.id);
  res.json({ online: status === 1 });
});

app.post("/email", async (req, res) => {
  const { email } = req.body;
  await sendEmailToQueue({ email });
  res.json({ success: true, message: "Email job queued" });
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
