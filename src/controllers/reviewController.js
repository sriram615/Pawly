const reviewService = require('../services/reviewService');

const create = async (req, res) => {
  try {
    const review = await reviewService.create(req.user.id, req.body);
    res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = { create };
