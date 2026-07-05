import { AppError } from '../utils/appError.js';

export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Handle Prisma unique constraint violation (P2002)
  if (err.code === 'P2002') {
    statusCode = 400;
    const fields = err.meta?.target || [];
    message = `Duplicate field value: ${fields.join(', ')}. Please use another value.`;
  }

  // Handle Prisma record not found (P2025)
  if (err.code === 'P2025') {
    statusCode = 404;
    message = 'Record not found';
  }

  // Log non-operational/server errors for debugging
  if (statusCode === 500) {
    console.error('ERROR 💥:', err);
  }

  return res.status(statusCode).json({
    success: false,
    message
  });
};
