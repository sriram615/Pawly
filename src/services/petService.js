const { Pet } = require('../models');

const getAll = async (ownerId) => {
  return await Pet.find({ owner_id: ownerId, is_active: true });
};

const getById = async (id, ownerId) => {
  return await Pet.findOne({ _id: id, owner_id: ownerId, is_active: true });
};

const create = async (ownerId, data) => {
  const { name, breed, dob, weight_kg, size_category, special_needs, photo_url } = data;
  const pet = await Pet.create({
    owner_id: ownerId,
    name,
    breed,
    dob,
    weight_kg,
    size_category,
    special_needs: special_needs || [],
    photo_url
  });
  return pet;
};

const update = async (id, ownerId, data) => {
  const updateData = {};
  for (const [key, value] of Object.entries(data)) {
    if (['name', 'breed', 'dob', 'weight_kg', 'size_category', 'special_needs', 'photo_url', 'is_active'].includes(key)) {
      updateData[key] = value;
    }
  }

  if (Object.keys(updateData).length === 0) return null;

  return await Pet.findOneAndUpdate(
    { _id: id, owner_id: ownerId },
    { $set: updateData },
    { new: true }
  );
};

const deletePet = async (id, ownerId) => {
  const result = await Pet.findOneAndUpdate(
    { _id: id, owner_id: ownerId },
    { $set: { is_active: false } }
  );
  return result !== null;
};

module.exports = { getAll, getById, create, update, deletePet };
