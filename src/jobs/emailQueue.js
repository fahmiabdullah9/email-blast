const { Queue } = require("bullmq");
const redisConfig = require("../config/redis");

const emailQueue = new Queue("email-blast-queue", redisConfig);

module.exports = emailQueue;
