// backend/src/services/firebaseService.js
const admin = require('firebase-admin');
const path = require('path');
const env = require('../config/env');

let firebaseApp = null;

function initFirebase() {
  if (firebaseApp) return firebaseApp;

  const serviceAccountPath = path.resolve(process.cwd(), env.firebaseServiceAccountPath);
  // eslint-disable-next-line import/no-dynamic-require
  const serviceAccount = require(serviceAccountPath);

  firebaseApp = admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });

  return firebaseApp;
}

/**
 * Verify Firebase ID token (from frontend)
 * @param {string} idToken
 * @returns {Promise<object>} decoded token payload
 */
async function verifyIdToken(idToken) {
  initFirebase();
  return admin.auth().verifyIdToken(idToken);
}

/**
 * Get Firebase user record by uid
 * @param {string} uid
 * @returns {Promise<object>}
 */
async function getUserByUid(uid) {
  initFirebase();
  return admin.auth().getUser(uid);
}

module.exports = { initFirebase, verifyIdToken, getUserByUid };
