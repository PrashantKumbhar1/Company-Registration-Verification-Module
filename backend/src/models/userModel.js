// backend/src/models/userModel.js
const pool = require('../config/db');
const bcrypt = require('bcrypt');

const SALT_ROUNDS = 10;

// ------------------------------------------------------------
// CREATE USER (for Firebase Signup)
// ------------------------------------------------------------
async function createUserFromFirebase({
  email,
  passwordPlaceholder,
  full_name = 'Unknown',
  signup_type = 'e',
  gender = 'o',
  mobile_no = null,
  is_email_verified = false,
  is_mobile_verified = false,
}) {
  const passwordHash = await bcrypt.hash(passwordPlaceholder, SALT_ROUNDS);

  const sql = `
    INSERT INTO users (
      email,
      password,
      full_name,
      signup_type,
      gender,
      mobile_no,
      is_mail_verified,
      is_mo_verified
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
    RETURNING id, email, full_name, signup_type, gender, mobile_no,
              is_mail_verified, is_mo_verified, created_at;
  `;

  const vals = [
    email,
    passwordHash,
    full_name,
    signup_type,
    gender,
    mobile_no,
    is_email_verified,   // maps to is_mail_verified
    is_mobile_verified   // maps to is_mo_verified
  ];

  const { rows } = await pool.query(sql, vals);
  return rows[0];
}

// ------------------------------------------------------------
// FIND USER BY EMAIL
// ------------------------------------------------------------
async function findUserByEmail(email) {
  const { rows } = await pool.query(
    `SELECT * FROM users WHERE email = $1 LIMIT 1`,
    [email]
  );
  return rows[0] || null;
}

// ------------------------------------------------------------
// FIND USER BY ID
// ------------------------------------------------------------
async function findUserById(id) {
  const { rows } = await pool.query(
    `SELECT id, email, full_name, signup_type, gender, mobile_no,
            is_mail_verified AS is_email_verified,
            is_mo_verified AS is_mobile_verified,
            created_at
     FROM users
     WHERE id = $1 LIMIT 1`,
    [id]
  );
  return rows[0] || null;
}

// ------------------------------------------------------------
// UPDATE VERIFICATION FLAGS
// ------------------------------------------------------------
async function updateVerificationFlags(id, {
  is_email_verified = null,
  is_mobile_verified = null
}) {
  const setParts = [];
  const vals = [];
  let i = 1;

  if (is_email_verified !== null) {
    setParts.push(`is_mail_verified = $${i++}`);
    vals.push(is_email_verified);
  }

  if (is_mobile_verified !== null) {
    setParts.push(`is_mo_verified = $${i++}`);
    vals.push(is_mobile_verified);
  }

  if (setParts.length === 0) return null;

  vals.push(id);

  const sql = `
    UPDATE users
    SET ${setParts.join(', ')}
    WHERE id = $${i}
    RETURNING id, email, full_name, gender, mobile_no,
              is_mail_verified AS is_email_verified,
              is_mo_verified AS is_mobile_verified;
  `;

  const { rows } = await pool.query(sql, vals);
  return rows[0];
}

module.exports = {
  createUserFromFirebase,
  findUserByEmail,
  findUserById,
  updateVerificationFlags,
};
