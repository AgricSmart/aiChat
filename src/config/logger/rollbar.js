import Rollbar from 'rollbar';
import dotenv from "dotenv";

dotenv.config();

// Initialize Rollbar
const rollbar = new Rollbar({
    accessToken: process.env.ROLLBAR_ACCESS_TOKEN,
    captureUncaught: true,
    captureUnhandledRejections: true,
    enabled: process.env.NODE_ENV === "production",
    environment: process.env.NODE_ENV,
});

// Simplified error logging without user context
export default {
    logError: (error) => rollbar.error(error),
    // Add other Rollbar methods as needed
};
