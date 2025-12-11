const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(morgan('dev'));
app.use(express.json());

// ...existing requires and middleware above
// Simple root route
app.get('/', (req, res) => {
  res.send('Welcome to Bluestock Warmup Backend — see /health for status.');
});

// Existing /health route
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Backend server is running',
    env: env.nodeEnv,
  });
});

const debugRoutes = require('./routes/debugRoutes');
app.use('/debug', debugRoutes);

const companyRoutes = require('./routes/companyRoutes');
app.use('/api/company', companyRoutes);


const PORT = process.env.PORT || 5000;

const firebaseAuthRoutes = require('./routes/firebaseAuthRoutes');
app.use('/api/auth/firebase', firebaseAuthRoutes);

// optional initialization log
const firebaseService = require('./services/firebaseService');
try {
  firebaseService.initFirebase();
  console.log('✅ Firebase Admin initialized');
} catch (err) {
  console.warn('⚠️ Firebase Admin init failed:', err.message);
}

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
