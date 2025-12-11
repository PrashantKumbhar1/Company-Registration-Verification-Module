// backend/src/config/db.js
const { Pool } = require('pg');
const env = require('./env');

console.log('DEBUG: DATABASE_URL (masked):', (() => {
  const s = env.databaseUrl || '';
  // mask password for safety in logs
  return s.replace(/:\/\/([^:]+):([^@]+)@/, '://$1:*****@');
})());

if (!env.databaseUrl) {
  console.error('❌ DATABASE_URL is not set. Check backend/.env');
}

const pool = new Pool({
  connectionString: env.databaseUrl,
  ssl: { rejectUnauthorized: false } // allow SSL for Neon (safe for dev)
});

async function testConnection() {
  try {
    const { rows } = await pool.query('SELECT NOW() as now');
    console.log('✅ Connected to PostgreSQL at:', rows[0].now);
  } catch (err) {
    console.error('❌ Error connecting to PostgreSQL:', err.message);
  }
}

testConnection().catch(() => {});

module.exports = pool;
