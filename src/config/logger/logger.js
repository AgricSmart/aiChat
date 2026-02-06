import winston from 'winston';
import rollbar from './rollbar.js'; 

// Create a logger instance
const logger = winston.createLogger({
    level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),
    transports: [
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.simple()
            )
        }),
        // Add other transports as needed (e.g., file, HTTP)
    ],
});

// Simplified logging methods without user context
export default {
    info: (message) => logger.info(message),
    error: (message) => {
        logger.error(message); // Log to Winston
        rollbar.logError(message); // Log to Rollbar
    },
    // Add other logging methods as needed
};