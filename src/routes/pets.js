const express = require('express');
const router = express.Router();
const petController = require('../controllers/petController');
const { authenticateToken } = require('../middleware/auth');

router.use(authenticateToken);

router.get('/', petController.getAll);
router.get('/:id', petController.getById);
router.post('/', petController.create);
router.patch('/:id', petController.update);
router.delete('/:id', petController.deletePet);

module.exports = router;
