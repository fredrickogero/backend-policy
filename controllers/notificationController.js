const NotificationLog = require('../models/NotificationLog');

const getAllNotifications = async (req, res) => {
  try {
    const logs = await NotificationLog.find().sort({ sentAt: -1 });
    res.json(logs);
  } catch (error) {
    console.error('Fetch notifications error:', error);
    res.status(500).json({ message: 'Error fetching notifications' });
  }
};

module.exports = { getAllNotifications };
