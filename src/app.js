import express from 'express';
import cors from 'cors';
import blogRoutes from './routes/blog.routes.js';
import { errorHandler } from './middleware/errorHandler.js';
import { AppError } from './utils/appError.js';

const app = express();

// Enable Cross-Origin Resource Sharing
app.use(cors());

// Parse incoming JSON payloads
app.use(express.json());

// Main application routes
app.use('/api/blogs', blogRoutes);

// API Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Blog management backend API is running smoothly',
    timestamp: new Date()
  });
});

// Welcome / Root Endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the Blog Management API. Visit /health for status or /api/blogs for resources.',
    version: '1.0.0'
  });
});

// Fallback for non-existent routes
app.use((req, res, next) => {
  next(new AppError(`Cannot find route ${req.originalUrl} on this server.`, 404));
});

// Global error handler middleware
app.use(errorHandler);

export default app;
