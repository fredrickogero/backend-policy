const nodemailer = require('nodemailer');
require('dotenv').config(); // Ensure env variables are loaded

// Setup email transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: process.env.EMAIL_PORT || 587,
  secure: false, // use TLS (false = STARTTLS)
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Send email to a policyholder.
 * @param {Object} options 
 * @param {string} options.to
 * @param {string} options.name
 * @param {string} options.policyNumber
 * @param {string} options.expiryDate
 * @param {number} options.premiumPaid
 * @param {string} options.insuranceCompany
 * @param {string} options.policyType
 * @param {string} options.status - "expired" | "expiring"
 */
const sendEmail = async ({ to, name, policyNumber, expiryDate, premiumPaid, insuranceCompany, policyType, status }) => {
  const expiry = new Date(expiryDate).toDateString();

  const subject = status === "expired"
    ? `❌ Policy Expired - ${policyNumber}`
    : `⏰ Policy Expiry Reminder - ${policyNumber}`;

  const message = status === "expired"
    ? `
Dear ${name},

This is to inform you that your insurance policy has expired.

📝 Policy Number: ${policyNumber}  
💼 Insurance Company: ${insuranceCompany}  
📄 Policy Type: ${policyType}  
💰 Premium Paid: KES ${premiumPaid.toLocaleString()}  
📅 Expired On: ${expiry}

Please renew your policy immediately to avoid coverage gaps.

Regards,  
PIPENS Insurance Portal
    `
    : `
Dear ${name},

This is a reminder that your insurance policy is approaching expiry.

📝 Policy Number: ${policyNumber}  
💼 Insurance Company: ${insuranceCompany}  
📄 Policy Type: ${policyType}  
💰 Premium Paid: KES ${premiumPaid.toLocaleString()}  
📅 Expiry Date: ${expiry}

Please ensure timely renewal to continue enjoying coverage.

Regards,  
PIPENS Insurance Portal
    `;

  try {
    await transporter.sendMail({
      from: `"PIPENS Insurance" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text: message,
    });

    console.log(`✅ Email sent to ${to} [${status}]`);
  } catch (error) {
    console.error(`❌ Failed to send email to ${to}:`, error.message);
    throw error;
  }
};

module.exports = sendEmail;
