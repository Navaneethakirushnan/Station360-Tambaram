
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic test route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Station360 Backend API!',
    project: 'Station360 - Tambaram',
    status: 'Server is running'
  });
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`Station360 Backend running on http://localhost:${PORT}`);
});
