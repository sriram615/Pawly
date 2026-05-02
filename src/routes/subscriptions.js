const express = require('express');
const router = express.Router();
const subscriptionController = require('../controllers/subscriptionController');
const { authenticateToken } = require('../middleware/auth');

router.get('/', authenticateToken, subscriptionController.getAll);
router.patch('/:id/pause', authenticateToken, subscriptionController.pause);
router.delete('/:id', authenticateToken, subscriptionController.deleteSub);

module.exports = router;
