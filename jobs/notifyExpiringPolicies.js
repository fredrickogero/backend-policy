const PolicyHolder = require('../models/policyHolder');
const NotificationLog = require('../models/NotificationLog');
const sendEmail = require('../utils/sendEmail');

module.exports = (agenda) => {
  agenda.define(
    'notify expiring policies',
    {
      concurrency: 1,
      lockLifetime: 10000,
    },
    async (job, done) => {
      try {
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Start of today
        const notifyDays = [60, 30, 21, 14, 7, 1];

        // ✅ Notify upcoming expiries
        for (const daysBefore of notifyDays) {
          const targetDate = new Date(today);
          targetDate.setDate(today.getDate() + daysBefore);

          const policies = await PolicyHolder.find({
            expiryDate: {
              $gte: new Date(targetDate.setHours(0, 0, 0, 0)),
              $lt: new Date(targetDate.setHours(23, 59, 59, 999)),
            },
          });

          for (const policy of policies) {
            const { contact, policyNumber, expiryDate } = policy;

            const alreadySent = await NotificationLog.findOne({
              policyNumber,
              expiryDate,
              message: `Reminder sent ${daysBefore} days before expiry`,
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
                status: 'expiring',
              });

              await NotificationLog.create({
                policyNumber,
                email: contact.email,
                customerName: policy.insured,
                policyType: policy.policyType,
                insuranceCompany: policy.insuranceCompany,
                premiumPaid: policy.premiumPaid,
                expiryDate,
                daysBeforeExpiry: daysBefore,
                channel: 'Email',
                Expired: false,
                message: `Reminder sent ${daysBefore} days before expiry`,
              });

              console.log(`✅ Expiry reminder (${daysBefore} days) sent to ${contact.email}`);
            }
          }
        }

        // ✅ Notify already expired policies
        const expiredPolicies = await PolicyHolder.find({
          expiryDate: { $lt: today },
        });

        for (const policy of expiredPolicies) {
          const { contact, policyNumber, expiryDate } = policy;

          const alreadySent = await NotificationLog.findOne({
            policyNumber,
            expiryDate,
            message: 'Notification for expired policy',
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
              status: 'expired',
            });

            await NotificationLog.create({
              policyNumber,
              email: contact.email,
              customerName: policy.insured,
              policyType: policy.policyType,
              insuranceCompany: policy.insuranceCompany,
              premiumPaid: policy.premiumPaid,
              expiryDate,
              daysBeforeExpiry: 0,
              channel: 'Email',
              Expired: true,
              message: 'Notification for expired policy',
            });

            console.log(`⚠️ Expired policy alert sent to ${contact.email}`);
          }
        }

        done(); // Mark job as successful
      } catch (err) {
        console.error('❌ Job failed:', err);
        done(err);
      }
    }
  );
};
