// backend/src/models/companyModel.js
const pool = require('../config/db');

async function createCompanyProfile(data) {
  const sql = `
    INSERT INTO company_profile (
      company_logo_url, company_banner_url, company_name, about_company,
      organizations_type, industry_type, team_size, year_of_establishment,
      company_website, company_app_link, company_vision, headquarter_phone_no,
      social_links, map_location_url, careers_link, owner_id, is_claimed, headquarter_mail_id
    ) VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18
    ) RETURNING *;
  `;
  const vals = [
    data.company_logo_url || null,
    data.company_banner_url || null,
    data.company_name,
    data.about_company || null,
    data.organizations_type || null,
    data.industry_type || null,
    data.team_size || null,
    data.year_of_establishment || null,
    data.company_website || null,
    data.company_app_link || null,
    data.company_vision || null,
    data.headquarter_phone_no || null,
    data.social_links ? JSON.stringify(data.social_links) : null,
    data.map_location_url || null,
    data.careers_link || null,
    data.owner_id,
    data.is_claimed || false,
    data.headquarter_mail_id || null
  ];
  const { rows } = await pool.query(sql, vals);
  return rows[0];
}

async function getCompanyByOwner(ownerId) {
  const { rows } = await pool.query('SELECT * FROM company_profile WHERE owner_id = $1 LIMIT 1', [ownerId]);
  return rows[0] || null;
}

async function updateCompanyProfile(ownerId, patch) {
  const parts = [];
  const vals = [];
  let i = 1;
  for (const key of Object.keys(patch)) {
    // only allow specific fields
    if ([
      'company_logo_url','company_banner_url','company_name','about_company','organizations_type',
      'industry_type','team_size','year_of_establishment','company_website','company_app_link','company_vision',
      'headquarter_phone_no','social_links','map_location_url','careers_link','is_claimed','headquarter_mail_id'
    ].includes(key)) {
      parts.push(`${key} = $${i++}`);
      vals.push(key === 'social_links' ? JSON.stringify(patch[key]) : patch[key]);
    }
  }
  if (parts.length === 0) return null;
  vals.push(ownerId);
  const sql = `UPDATE company_profile SET ${parts.join(', ')} WHERE owner_id = $${i} RETURNING *`;
  const { rows } = await pool.query(sql, vals);
  return rows[0] || null;
}

module.exports = { createCompanyProfile, getCompanyByOwner, updateCompanyProfile };
