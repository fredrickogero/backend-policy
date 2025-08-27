const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");
const policyHolderRoutes = require("./routes/policyHolderRoutes");
const premiumRoute = require('./routes/premiumRoute');
const notificationRoute = require('./routes/notificationRoute');
const notificationsExpiredRoute = require('./routes/notificationsExpiredRoute');
const agenda = require("./agenda");
const jobRoutes = require('./routes/jobRoutes');


dotenv.config();


const app = express();



app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"]}));

app.use(express.json());

require('./agenda'); // Load and start agenda jobs
app.use("/api/auth", authRoutes);
app.use("/api/policyholders", policyHolderRoutes);
app.use('/api/premium', premiumRoute);
app.use('/api/notifications', notificationRoute);
app.use('/api/notifications', notificationsExpiredRoute);
app.use('/api/jobs', jobRoutes);





mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));
app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});