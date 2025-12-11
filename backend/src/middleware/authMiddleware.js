// backend/src/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const createError = require('http-errors');

function requireAuth(req, res, next) {
  try {
    // Accept header Authorization: Bearer <token> or x-auth-token header
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.split(' ')[1] : (req.headers['x-auth-token'] || null);

    if (!token) throw createError(401, 'Authentication token required');

    const payload = jwt.verify(token, env.jwtSecret);
    req.user = { id: payload.userId, email: payload.email };
    next();
  } catch (err) {
    next(createError(401, 'Invalid or expired token'));
  }
}

module.exports = requireAuth;
