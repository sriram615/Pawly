const express = require('express');
const router = express.Router();
const pricingService = require('../services/pricingService');
const { authenticateToken } = require('../middleware/auth');

router.post('/estimate', authenticateToken, async (req, res) => {
  try {
    const estimate = await pricingService.getEstimate(req.body);
    res.json(estimate);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
