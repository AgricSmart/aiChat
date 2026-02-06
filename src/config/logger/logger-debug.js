// A simple debug logger that won't interfere with execution
const debugLogger = {
  info: (message) => console.log(`[INFO] ${message}`),
  error: (message, meta) => console.error(`[ERROR] ${message}`, meta),
  warn: (message) => console.warn(`[WARN] ${message}`),
  debug: (message) => console.log(`[DEBUG] ${message}`)
};

export default debugLogger; 