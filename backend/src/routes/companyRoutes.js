// backend/src/routes/companyRoutes.js
const express = require('express');
const router = express.Router();
const requireAuth = require('../middleware/authMiddleware');
const companyCtrl = require('../controllers/companyController');

router.post('/register-profile', requireAuth, companyCtrl.registerProfile);
router.get('/my-profile', requireAuth, companyCtrl.getMyProfile);
router.put('/update-profile', requireAuth, companyCtrl.updateProfile);

module.exports = router;
