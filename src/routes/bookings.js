const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { authenticateToken } = require('../middleware/auth');
const { isWalker } = require('../middleware/roleGuard');

router.use(authenticateToken);

router.post('/', bookingController.create);
router.get('/', bookingController.getAll);
router.get('/:id', bookingController.getById);

router.patch('/:id/confirm', isWalker, bookingController.confirm);
router.patch('/:id/cancel', bookingController.cancel);

module.exports = router;
