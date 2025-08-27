const mongoose = require('mongoose');

const PolicyHolderSchema = new mongoose.Schema({
  insured: String,
  contact: {
    email: String,
    phone: String
  },
  address: String,
  policyNumber: String,
  premiumPaid: Number,
  description: String,
  insuranceCompany: String,
  policyType: String,
  expiryDate: Date,
});

// ✅ Prevent OverwriteModelError in dev environments
module.exports = mongoose.models.PolicyHolder || mongoose.model('PolicyHolder', PolicyHolderSchema);
