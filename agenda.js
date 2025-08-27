const Agenda = require('agenda');
const mongoConnectionString = process.env.MONGO_URI || 'mongodb://localhost:27017/yourdbname';

const agenda = new Agenda({
  db: { address: mongoConnectionString, collection: 'agendaJobs' }
});

// Load jobs
require('./jobs/notifyExpiringPolicies')(agenda);

// Schedule it to run every day at 11:00 AM
agenda.on('ready', async () => {
  await agenda.start();

  await agenda.every('0 11 * * *', 'notify expiring policies', null, {
    timezone: 'Africa/Nairobi' // Optional, adjust as needed
  });

  console.log('⏰ Agenda scheduled: notify expiring policies daily at 11:00 AM');
});

module.exports = agenda;
