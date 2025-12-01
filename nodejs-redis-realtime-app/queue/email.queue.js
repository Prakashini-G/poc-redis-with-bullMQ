const { Queue } = require("bullmq");

const emailQueue = new Queue("emailQueue", {
  connection: {
    host: "127.0.0.1",
    port: 6379
  }
});

const sendEmailToQueue = async (data) => {
  await emailQueue.add("sendEmail", data);
};

module.exports = { sendEmailToQueue };
