const { Worker } = require("bullmq");
const nodemailer = require("nodemailer");
const redisConfig = require("../config/redis");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const emailWorker = new Worker(
  "email-blast-queue",
  async (job) => {
    const { to, subject, html } = job.data;

    console.log(`[Processing] Mengirim email ke: ${to}`);

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    });

    return { status: "sent", to };
  },
  redisConfig,
);

emailWorker.on("completed", (job) =>
  console.log(`[Success] Job ${job.id} selesai.`),
);
emailWorker.on("failed", (job, err) =>
  console.error(`[Failed] Job ${job.id} gagal: ${err.message}`),
);

module.exports = emailWorker;
