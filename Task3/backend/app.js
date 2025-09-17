import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import config from './api/config/config.js';
import connectDB from './api/database/connect.mongodb.js';
import routes from './api/routes/index.js';
import { handleServerErrors, handleNotFound } from './api/middlewares/errorHandler.js';

const app = express();

// Initialize app with async setup
const initializeApp = async () => {
  // Connect to MongoDB
  await connectDB();
};

// Start the initialization
initializeApp().catch(console.error);

// Security middleware
app.use(helmet());
app.use(cors({
  origin: config.cors.origin,
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.maxRequests,
  message: {
    error: {
      status: 429,
      message: 'Too many requests, please try again later.'
    }
  }
});
app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

// API routes
app.use('/api/v1', routes);

// 404 handler
app.use(handleNotFound);

// Error handling middleware
app.use(handleServerErrors);

export { app };