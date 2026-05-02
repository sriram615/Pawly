const petService = require('../services/petService');

const getAll = async (req, res) => {
  try {
    const pets = await petService.getAll(req.user.id);
    res.json(pets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const pet = await petService.getById(req.params.id, req.user.id);
    if (!pet) return res.status(404).json({ error: 'Pet not found' });
    res.json(pet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const pet = await petService.create(req.user.id, req.body);
    res.status(201).json(pet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const update = async (req, res) => {
  try {
    const pet = await petService.update(req.params.id, req.user.id, req.body);
    if (!pet) return res.status(404).json({ error: 'Pet not found' });
    res.json(pet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deletePet = async (req, res) => {
  try {
    const success = await petService.deletePet(req.params.id, req.user.id);
    if (!success) return res.status(404).json({ error: 'Pet not found' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, getById, create, update, deletePet };
