const PolicyHolder = require('../models/policyHolder');
const  NotificationLog = require('../models/NotificationLog');
const sendEmail = require('../utils/sendEmail');

const notifyExpiredPolicies = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const expiredPolicies = await PolicyHolder.find({
      expiryDate: { $lt: today }
    });

    let count = 0;

    for (const policy of expiredPolicies) {
      const { contact, policyNumber, expiryDate } = policy;

      const alreadySent = await NotificationLog.findOne({
        policyNumber,
        expiryDate,
        expired: true
      });

      if (!alreadySent && contact?.email) {
        await sendEmail({
          to: contact.email,
          name: policy.insured,
          policyNumber,
          expiryDate,
          premiumPaid: policy.premiumPaid,
          insuranceCompany: policy.insuranceCompany,
          policyType: policy.policyType,
          status: 'expired'
        });

        await NotificationLog.create({
          policyNumber,
          email: contact.email,
          customerName: policy.insured,
          policyType: policy.policyType,
          insuranceCompany: policy.insuranceCompany,
          premiumPaid: policy.premiumPaid,
          expiryDate,
          expired: true,
          channel: 'Email',
          message: 'Expired notice sent'
        });

        console.log(`📩 Sent expired notice to ${contact.email}`);
        count++;
      }
    }

    res.json({ message: `${count} expired policies notified.` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to notify expired policies' });
  }
};

module.exports = { notifyExpiredPolicies };
