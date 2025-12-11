// backend/src/controllers/firebaseAuthController.js
const createError = require('http-errors');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const firebaseService = require('../services/firebaseService');
const userModel = require('../models/userModel');

const DEFAULT_GENDER = 'o'; // 'm'|'f'|'o'

/**
 * POST /api/auth/firebase/login
 * Body: { idToken, full_name?, mobile_no?, gender? }
 * Header alternative: x-firebase-id-token
 */
async function firebaseLogin(req, res, next) {
  try {
    const idToken = req.header('x-firebase-id-token') || req.body.idToken;
    console.log(">>> RECEIVED idToken raw length:", idToken ? idToken.length : 'none');
    console.log(">>> RECEIVED idToken (first 200 chars):", JSON.stringify(idToken).slice(0,200));

    if (!idToken) throw createError(400, 'Firebase ID token required');

    // Verify token
    const decoded = await firebaseService.verifyIdToken(idToken);
    // decoded contains uid, email, email_verified, phone_number, etc.
    const { uid, email, email_verified } = decoded;
    if (!email) throw createError(400, 'Firebase token missing email');

    // Optional: get full firebase user (to read phoneNumber / displayName reliably)
    let fbUser = null;
    try {
      fbUser = await firebaseService.getUserByUid(uid);
    } catch (err) {
      // non-fatal — proceed with whatever decoded token contains
      fbUser = null;
    }

    // Determine user fields (priority: request body -> firebase user -> decoded)
    const full_name = req.body.full_name || (fbUser && fbUser.displayName) || 'Unknown';
    const mobile_no = req.body.mobile_no || (fbUser && fbUser.phoneNumber) || decoded.phone_number || null;
    const gender = req.body.gender || DEFAULT_GENDER;

    // See if user already exists in our DB
    let user = await userModel.findUserByEmail(email);

    if (!user) {
      // Create a placeholder password (because schema requires password NOT NULL)
      const placeholder = `__firebase__${uid}`;
      user = await userModel.createUserFromFirebase({
        email,
        passwordPlaceholder: placeholder,
        full_name,
        signup_type: 'e',
        gender,
        mobile_no,
        is_email_verified: !!email_verified,
        is_mobile_verified: !!mobile_no,
      });
    } else {
      // Update verification flags if changed
      await userModel.updateVerificationFlags(user.id, {
        is_email_verified: !!email_verified,
        is_mobile_verified: !!mobile_no,
      });
      user = await userModel.findUserById(user.id);
    }

    // Sign backend JWT (90 days)
    const payload = { userId: user.id, email: user.email };
    const token = jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

    res.json({
      success: true,
      message: 'Authentication successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        mobile_no: user.mobile_no,
        is_email_verified: user.is_email_verified,
        is_mobile_verified: user.is_mobile_verified,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { firebaseLogin };
