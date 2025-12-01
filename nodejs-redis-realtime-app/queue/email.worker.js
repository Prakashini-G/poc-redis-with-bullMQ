const { Worker } = require("bullmq");

console.log("✅ Email Worker Started...");

new Worker(
  "emailQueue",
  async (job) => {
    console.log("📨 Sending email to:", job.data.email);

    // Fake delay (simulate email sending)
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log("✅ Email successfully sent:", job.data.email);
  },
  {
    connection: {
      host: "127.0.0.1",
      port: 6379
    }
  }
);
