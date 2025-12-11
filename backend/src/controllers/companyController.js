// backend/src/controllers/companyController.js
const createError = require('http-errors');
const companyModel = require('../models/companyModel');

async function registerProfile(req, res, next) {
  try {
    const ownerId = req.user.id;
    // prevent multiple profiles per owner
    const exists = await companyModel.getCompanyByOwner(ownerId);
    if (exists) throw createError(409, 'Company profile already exists for this user');

    // minimal required field validation
    if (!req.body.company_name) throw createError(400, 'company_name is required');

    const payload = { ...req.body, owner_id: ownerId };
    const created = await companyModel.createCompanyProfile(payload);
    res.status(201).json({ success: true, profile: created });
  } catch (err) { next(err); }
}

async function getMyProfile(req, res, next) {
  try {
    const ownerId = req.user.id;
    const profile = await companyModel.getCompanyByOwner(ownerId);
    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found' });
    res.json({ success: true, profile });
  } catch (err) { next(err); }
}

async function updateProfile(req, res, next) {
  try {
    const ownerId = req.user.id;
    const patch = req.body;
    const updated = await companyModel.updateCompanyProfile(ownerId, patch);
    if (!updated) return res.status(404).json({ success: false, message: 'Profile not found or nothing to update' });
    res.json({ success: true, profile: updated });
  } catch (err) { next(err); }
}

module.exports = { registerProfile, getMyProfile, updateProfile };
