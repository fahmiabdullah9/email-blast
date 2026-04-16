require("dotenv").config();

const redisConfig = {
  connection: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
  },
};

module.exports = redisConfig;
