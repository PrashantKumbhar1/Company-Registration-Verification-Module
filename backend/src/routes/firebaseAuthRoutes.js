// backend/src/routes/firebaseAuthRoutes.js
const express = require('express');
const router = express.Router();
const { firebaseLogin } = require('../controllers/firebaseAuthController');

// POST /api/auth/firebase/login
router.post('/login', firebaseLogin);

module.exports = router;
