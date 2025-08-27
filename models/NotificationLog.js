const mongoose = require('mongoose');

const notificationLogSchema = new mongoose.Schema({
  policyNumber: { type: String, required: true },
  email: { type: String, required: true },
  customerName: { type: String, required: true },
  policyType: { type: String },
  insuranceCompany: { type: String },
  premiumPaid: { type: Number },
  expiryDate: { type: Date, required: true },
  daysBeforeExpiry: {
  type: Number,
  required: true,
}
,
  channel: { type: String, default: 'Email' },
  message: { type: String },
  sentAt: { type: Date, default: Date.now },
  expired: { type: Boolean, default: false }
});

// Add indexes for faster filtering if needed
notificationLogSchema.index({ email: 1 });
notificationLogSchema.index({ policyNumber: 1 });
notificationLogSchema.index({ expiryDate: 1 });
notificationLogSchema.index({ sentAt: -1 });

module.exports = mongoose.model('NotificationLog', notificationLogSchema);
