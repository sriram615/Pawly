require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { connectDB } = require('./db/client');
const { startWalkerMatchingJob, startSubscriptionRenewalJob } = require('./jobs/cron_jobs');

const authRoutes = require('./routes/auth');
const petRoutes = require('./routes/pets');
const walkerRoutes = require('./routes/walkers');
const bookingRoutes = require('./routes/bookings');
const subscriptionRoutes = require('./routes/subscriptions');
const reviewRoutes = require('./routes/reviews');
const pricingRoutes = require('./routes/pricing');

const app = express();

// CORS — allow frontend dev server
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:5173'],
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'PawWalk API', db: 'mongodb' }));

// Routes
app.use('/auth', authRoutes);
app.use('/pets', petRoutes);
app.use('/walkers', walkerRoutes);
app.use('/bookings', bookingRoutes);
app.use('/subscriptions', subscriptionRoutes);
app.use('/reviews', reviewRoutes);
app.use('/pricing', pricingRoutes);

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ error: err.message || 'Something went wrong!' });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, async () => {
  await connectDB();
  console.log(`PawWalk API running on http://localhost:${PORT}`);
  // startWalkerMatchingJob();
  // startSubscriptionRenewalJob();
});
