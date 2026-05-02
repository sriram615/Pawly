const bookingService = require('../services/bookingService');

const create = async (req, res) => {
  try {
    const booking = await bookingService.create(req.user.id, req.body);
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAll = async (req, res) => {
  try {
    const bookings = await bookingService.getForUser(req.user);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const booking = await bookingService.getById(req.params.id, req.user);
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const confirm = async (req, res) => {
  try {
    const booking = await bookingService.updateStatus(req.params.id, req.user, 'confirmed');
    res.json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const cancel = async (req, res) => {
  try {
    const booking = await bookingService.updateStatus(req.params.id, req.user, 'cancelled');
    res.json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = { create, getAll, getById, confirm, cancel };
