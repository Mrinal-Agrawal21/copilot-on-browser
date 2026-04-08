/**
 * Error handlers for various scenarios.
 */
import { ApiError } from './ApiError.js';

export const handleCastErrorDB = err => {
    const message = `Invalid ${err.path}: ${err.value}.`;
    return new ApiError(400, message);
};

export const handleDuplicateFieldsDB = err => {
    const value = err.errmsg.match(/(["'])(\\?.)*?\1/)[0];
    const message = `Duplicate field value: ${value}. Please use another value!`;
    return new ApiError(400, message);
};

export const handleValidationErrorDB = err => {
    const errors = Object.values(err.errors).map(el => el.message);
    const message = `Invalid input data. ${errors.join('. ')}`;
    return new ApiError(400, message, errors);
};

export const handleJWTError = () => new ApiError(401, 'Invalid token. Please log in again!');

export const handleJWTExpiredError = () => new ApiError(401, 'Your token has expired! Please log in again.');

export { ApiError };

const errorMiddleware = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.message = err.message || "Something went wrong";

    // Handle MongoDB / Mongoose related errors specifically if necessary
    if (err.name === 'CastError') err = handleCastErrorDB(err);
    if (err.code === 11000) err = handleDuplicateFieldsDB(err);
    if (err.name === 'ValidationError') err = handleValidationErrorDB(err);
    if (err.name === 'JsonWebTokenError') err = handleJWTError();
    if (err.name === 'TokenExpiredError') err = handleJWTExpiredError();

    res.status(err.statusCode).json({
        success: false,
        message: err.message,
        errors: err.errors || [],
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
};

export default errorMiddleware;
