import { StatusCodes } from "http-status-codes";

/**
 * Base class for custom API errors
 */

class CustomAPIError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
};

export default CustomAPIError;
