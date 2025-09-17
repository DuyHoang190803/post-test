import dotenv from 'dotenv';

dotenv.config();

const config = {
  port: process.env.PORT || 3000,
  host: process.env.HOST || 'localhost',
  nodeEnv: process.env.NODE_ENV || 'development',

  // MongoDB Configuration
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/seta_task3',
  },

  // API Configuration
  api: {
    baseUrl: process.env.API_BASE_URL || '/api/v1',
    prefix: '/api/v1'
  },

  // CORS Configuration
  cors: {
    origin: [
      'http://localhost:5173', // Vite dev server
      'http://localhost:4173'  // Vite preview server
    ],
  },

  // Rate Limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100
  },


};

export default config;