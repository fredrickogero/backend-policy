const express = require('express');
const mongoose = require('mongoose');
const Agendash = require('agendash');
const agenda = require('./agenda');
require('./jobs/notifyExpiringPolicies')(agenda);

const app = express();

const startServer = async () => {
  try {
    // ✅ Connect to MongoDB first
    await mongoose.connect('mongodb://localhost:27017/policy',);
    console.log('✅ Mongoose connected');

    // ✅ Now start agenda
    await agenda.start();
    console.log('⏰ Agenda started');

    // ✅ Agendash dashboard
    app.use('/', Agendash(agenda));

    app.listen(5500, () => {
      console.log('📊 Agendash dashboard running at http://localhost:5500');
    });
  } catch (err) {
    console.error('❌ Failed to start:', err.message);
  }
};

startServer();
