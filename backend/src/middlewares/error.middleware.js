import { ApiError } from '../utils/ApiError.js';

/**
 * Global Express error handling middleware.
 */
const errorMiddleware = (err, req, res, next) => {
    let { statusCode, message } = err;

    // Check if error is an instance of custom ApiError
    if (!(err instanceof ApiError)) {
        statusCode = statusCode || 500;
        message = message || "Internal Server Error";
    }

    const response = {
        success: false,
        statusCode,
        message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    };

    res.status(statusCode).json(response);
};

export { errorMiddleware };
