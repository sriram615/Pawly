const { Walker, WalkerSlot, Pet } = require('../models');
const { calculateDistance } = require('../utils/haversine');

const getAvailable = async (params) => {
  const { slot, date, pet_id, lat, lng } = params;
  const dayOfWeek = new Date(date).getDay();

  // 1. Get Pet's special needs
  let requiresReactive = false;
  let requiresSenior = false;
  let requiresMedical = false;

  if (pet_id) {
    const pet = await Pet.findById(pet_id);
    if (!pet) throw new Error('Pet not found');
    const sn = pet.special_needs || [];
    requiresReactive = sn.includes('aggressive') || sn.includes('reactive');
    requiresSenior = sn.includes('senior');
    requiresMedical = sn.includes('medical');
  }

  // 2. Find eligible walkers based on capabilities
  const walkerQuery = {};
  if (requiresReactive) walkerQuery.accepts_reactive = true;
  if (requiresSenior) walkerQuery.accepts_senior = true;
  if (requiresMedical) walkerQuery.accepts_medical = true;

  // 3. To mimic the SQL JOIN, we first find the valid walkers, then check slots
  // Actually, let's find the slots first, then populate the walker
  let validWalkers = [];

  if (slot && date) {
    const slots = await WalkerSlot.find({
      slot_name: slot,
      day_of_week: dayOfWeek,
      is_available: true
    }).populate({
      path: 'walker_id',
      match: walkerQuery,
      populate: { path: 'user_id', select: 'name email phone' }
    });
    
    // Extract populated walkers that matched the query
    validWalkers = slots.filter(s => s.walker_id !== null).map(s => {
      const w = s.walker_id.toJSON();
      w.user_name = w.user_id ? w.user_id.name : 'Unknown';
      return w;
    });
  } else {
    // If no slot/date passed, just return walkers matching capabilities
    const walkers = await Walker.find(walkerQuery).populate('user_id', 'name email phone');
    validWalkers = walkers.map(w => {
      const doc = w.toJSON();
      doc.user_name = doc.user_id ? doc.user_id.name : 'Unknown';
      return doc;
    });
  }

  // 4. Filter by distance
  if (lat && lng) {
    return validWalkers.filter(walker => {
      if (!walker.location || !walker.location.lat) return false;
      const distance = calculateDistance(lat, lng, walker.location.lat, walker.location.lng);
      return distance <= walker.service_radius_km;
    });
  }

  return validWalkers;
};

const getById = async (id) => {
  const walker = await Walker.findById(id).populate('user_id', 'name email phone');
  if (!walker) return null;
  const doc = walker.toJSON();
  doc.name = doc.user_id ? doc.user_id.name : '';
  doc.email = doc.user_id ? doc.user_id.email : '';
  doc.phone = doc.user_id ? doc.user_id.phone : '';
  return doc;
};

module.exports = { getAvailable, getById };
