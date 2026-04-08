import { ApiResponse } from './ApiResponse.js';

export const sendResponse = (res, statusCode, data, message) => {
    const response = new ApiResponse(statusCode, data, message);
    return res.status(statusCode).json(response);
};

export const handleSuccess = (res, data, message = "Operation completed successfully") => {
    return sendResponse(res, 200, data, message);
};

export const handleCreated = (res, data, message = "Resource created successfully") => {
    return sendResponse(res, 201, data, message);
};

export const notFound = (res, data, message = "Resource not found") => {
    return sendResponse(res, 404, data, message);
};

export { ApiResponse };
