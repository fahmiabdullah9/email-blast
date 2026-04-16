const express = require("express");
require("dotenv").config();
require("./jobs/emailWorker"); // Menjalankan worker agar standby

const emailRoutes = require("./routes/emailRoutes");

const app = express();
app.use(express.json());

app.use("/api/email", emailRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Email Blast Service running on port ${PORT}`);
});
