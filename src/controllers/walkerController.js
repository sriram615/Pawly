const walkerService = require('../services/walkerService');

const getAvailable = async (req, res) => {
  try {
    const { slot, date, pet_id, lat, lng } = req.query;
    if (!slot || !date || !pet_id) {
      return res.status(400).json({ error: 'slot, date, and pet_id are required' });
    }
    const walkers = await walkerService.getAvailable({ 
      slot, 
      date, 
      pet_id, 
      lat: parseFloat(lat), 
      lng: parseFloat(lng) 
    });
    res.json(walkers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const walker = await walkerService.getById(req.params.id);
    if (!walker) return res.status(404).json({ error: 'Walker not found' });
    res.json(walker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAvailable, getById };
