// backend/src/config/env.js
const dotenv = require('dotenv');
dotenv.config();

const env = {
  port: process.env.PORT || 5000,
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '90d',
  nodeEnv: process.env.NODE_ENV || 'development',
  firebaseServiceAccountPath: process.env.FIREBASE_SERVICE_ACCOUNT || './src/config/firebase-service-account.json',
};

if (!env.databaseUrl) {
  console.warn('⚠️  DATABASE_URL is not set in .env');
}

module.exports = env;
