const mongoose = require('mongoose');

const premiumSchema = new mongoose.Schema({
  policyNumber: { type: String, required: true },
  amountPaid: { type: Number, required: true },
  insurer: { type: String, required: true },
  category: { type: String, required: true },
  expiry: { type: Date, required: true },
  insured: { type: String, required: true },
  description: { type: String, required: true },
  comment: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Premium', premiumSchema);