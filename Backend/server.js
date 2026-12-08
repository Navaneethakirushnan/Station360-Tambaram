
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import connectDB from './config/db.js';

import trainRoutes from './routes/trainRoutes.js';
import stationRoutes from './routes/stationRoutes.js';
import platformRoutes from './routes/platformRoutes.js';
import facilityRoutes from './routes/facilityRoutes.js';
import routeRoutes from './routes/routeRoutes.js';
import announcementRoutes from './routes/announcementRoutes.js';
import nearbyServiceRoutes from './routes/nearbyServiceRoutes.js';
import emergencyContactRoutes from './routes/emergencyContactRoutes.js';
import authRoutes from './routes/authRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';

dotenv.config();

const app = express();

const allowedOrigins = [
  'http://localhost:5173',
  process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Station360 Backend API!',
    project: 'Station360 - Tambaram',
    status: 'Server is running'
  });
});

app.use('/api/trains', trainRoutes);
app.use('/api/station', stationRoutes);
app.use('/api/platforms', platformRoutes);
app.use('/api/facilities', facilityRoutes);
app.use('/api/routes', routeRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/nearby-services', nearbyServiceRoutes);
app.use('/api/emergency-contacts', emergencyContactRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

app.use((err, req, res, next) => {
  console.error('Server Error:', err.message);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Station360 Backend running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

startServer();
