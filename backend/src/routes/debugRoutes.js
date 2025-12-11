// backend/src/routes/debugRoutes.js
const express = require('express');
const router = express.Router();

router.post('/echo', (req, res) => {
  // echo back the header and body (be careful: don't log secrets to public)
  res.json({
    headers_preview: {
      authorization: req.headers.authorization || null,
      x_firebase_id_token_header: req.headers['x-firebase-id-token'] || null,
    },
    body_received: req.body,
  });
});

module.exports = router;
