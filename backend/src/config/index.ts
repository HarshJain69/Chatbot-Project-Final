import dotenv from 'dotenv';

dotenv.config();

export const config = {
  // Server
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '5000', 10),
  apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:5000',

  // Database
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-chatbot',
  mongodbTestUri: process.env.MONGODB_TEST_URI || 'mongodb://localhost:27017/ai-chatbot-test',

  // JWT
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',

  // AI Providers
  openaiApiKey: process.env.OPENAI_API_KEY || '',
  googleApiKey: process.env.GOOGLE_API_KEY || '',
  dialogflowProjectId: process.env.DIALOGFLOW_PROJECT_ID || '',
  dialogflowLocation: process.env.DIALOGFLOW_LOCATION || 'us-central1',
  googleCredentialsPath: process.env.GOOGLE_APPLICATION_CREDENTIALS || '',

  // Rate Limiting
  rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
  rateLimitMaxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),

  // Session
  sessionTTLHours: parseInt(process.env.SESSION_TTL_HOURS || '24', 10),
  maxContextMessages: parseInt(process.env.MAX_CONTEXT_MESSAGES || '50', 10),

  // Token Limits
  maxTokensPerRequest: parseInt(process.env.MAX_TOKENS_PER_REQUEST || '2000', 10),
  maxTokensPerUserDaily: parseInt(process.env.MAX_TOKENS_PER_USER_DAILY || '50000', 10),

  // CORS
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',

  // Logging
  logLevel: process.env.LOG_LEVEL || 'info',

  // Feature Flags
  enableStreaming: process.env.ENABLE_STREAMING === 'true',
  enableFunctionCalling: process.env.ENABLE_FUNCTION_CALLING === 'true',
  enableContentFiltering: process.env.ENABLE_CONTENT_FILTERING === 'true',

  // Cost Tracking
  dailyBudgetUSD: parseFloat(process.env.DAILY_BUDGET_USD || '10'),
};

// Validation
if (config.nodeEnv === 'production') {
  if (!config.openaiApiKey && !config.googleApiKey) {
    throw new Error('At least one AI provider API key must be configured');
  }
  if (config.jwtSecret === 'your-secret-key') {
    throw new Error('JWT_SECRET must be set in production');
  }
}
