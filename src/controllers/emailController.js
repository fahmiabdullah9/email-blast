const ejs = require("ejs");
const path = require("path");
const emailQueue = require("../jobs/emailQueue");

exports.sendBlast = async (req, res) => {
  try {
    const { recipients, subject, pesan } = req.body; // recipients: [{email, nama}, ...]

    if (!recipients || !Array.isArray(recipients)) {
      return res
        .status(400)
        .json({ error: "Data recipients harus berupa Array" });
    }

    for (const user of recipients) {
      // Render template untuk tiap user
      const html = await ejs.renderFile(
        path.join(__dirname, "../templates/blast-content.ejs"),
        { nama: user.nama, pesan: pesan },
      );

      // Masukkan ke antrean Redis
      await emailQueue.add(
        "blast-job",
        {
          to: user.email,
          subject: subject,
          html: html,
        },
        {
          attempts: 3,
          backoff: 5000, // Retry tiap 5 detik jika gagal
        },
      );
    }

    res.json({
      message: `${recipients.length} email sedang diproses di background.`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
