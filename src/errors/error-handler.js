import { StatusCodes } from "http-status-codes";
import CustomAPIError from "./custom-api.js";
import logger from "../config/logger/logger.js";


const errorHandler = (err, req, res, next) => {
    // if response is already sent, pass to default Express error handler 
    if (res.headerSent) {
        return next(err)
    }

    logger.error('Error:', {
        name: err.name,
        message: err.message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
        methode: req.method
    });

    //Default error response 
    const defaultError = {
        statusCodes: err.statusCodes || StatusCodes.INTERNAL_SERVER_ERROR,
        message: err.meessage || 'Something went wrong, Please try again later'
    };

    //Send error response 
    res.status(defaultError.statusCode).json({
    success: false,
    error: {
        message: defaultError.message,
        ...CustomAPIError(process.env.NODE_ENV === 'development' && { stack: err.stack })
    }
    });
};

export default errorHandler;
