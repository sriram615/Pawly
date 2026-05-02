const express = require('express');
const router = express.Router();
const walkerController = require('../controllers/walkerController');
const { authenticateToken } = require('../middleware/auth');

router.use(authenticateToken);

router.get('/available', walkerController.getAvailable);
router.get('/:id', walkerController.getById);

module.exports = router;
