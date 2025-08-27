const express = require("express");
const router = express.Router();
const agenda = require("../agenda");

router.post("/run-expiry-job", async (req, res) => {
  try {
    await agenda.now("notify expiring policies");
    res.status(200).json({ message: "✅ Expiry job triggered successfully." });
  } catch (err) {
    console.error("❌ Failed to trigger job:", err);
    res.status(500).json({ error: "Failed to trigger job." });
  }
});

module.exports = router;
