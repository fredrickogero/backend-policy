const express = require('express');
const router = express.Router();
const NotificationLog = require('../models/NotificationLog');
const { notifyExpiredPolicies } = require('../controllers/notifyExpiredManually');

router.post('/expired/send', notifyExpiredPolicies);

router.get('/expired', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const expired = await NotificationLog.find({
      expiryDate: { $lt: today }
    }).sort({ expiryDate: -1 });

    res.json(expired);
  } catch (error) {
    console.error("Error fetching expired policies:", error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;