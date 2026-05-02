const mongoose = require('mongoose');
const { Pet, Booking, Subscription } = require('../models');
const pricingService = require('./pricingService');

const create = async (ownerId, data) => {
  const { walker_id, pet_ids, duration_min, slot, scheduled_date, frequency } = data;

  // 1. Fetch pets info to calculate pricing
  const pets = await Pet.find({ _id: { $in: pet_ids } });

  // Determine aggregate dog count and special needs for pricing
  const dogCount = pets.length;
  const allSpecialNeeds = [...new Set(pets.flatMap(p => p.special_needs))];
  
  // For size multiplier, we take the largest dog's category
  const sizeMap = { small: 1, medium: 2, large: 3, giant: 4 };
  const size_category = pets.reduce((max, p) => (sizeMap[p.size_category] > sizeMap[max] ? p.size_category : max), pets[0].size_category);

  // 2. Re-run pricing engine
  const pricing = await pricingService.getEstimate({
    duration_min,
    size_category,
    slot,
    dog_count: dogCount,
    special_needs: allSpecialNeeds,
    frequency
  });

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // 3. Create Subscription if needed
    let subscriptionId = null;
    if (frequency && frequency !== 'once') {
      // Calculate next_booking_date based on frequency (stub: scheduled_date + frequency interval)
      const nextDate = new Date(scheduled_date);
      nextDate.setDate(nextDate.getDate() + 7); // Simplified logic

      const params = {
        owner_id: ownerId,
        frequency,
        slot_preference: slot,
        pet_id: pet_ids[0], // Subscription in schema expects pet_id not pet_ids
        preferred_walker_id: walker_id,
        next_billing_date: nextDate
      };
      
      const sub = await Subscription.create([params], { session });
      subscriptionId = sub[0]._id;
    }

    // 4. Create Booking
    const bookingParams = {
      owner_id: ownerId,
      walker_id: walker_id,
      pet_ids: pet_ids,
      duration_minutes: duration_min,
      slot: slot,
      scheduled_date: scheduled_date,
      status: 'pending',
      frequency: frequency || 'once',
      subscription_id: subscriptionId,
      pricing_snapshot: pricing.breakdown,
      base_price: pricing.base_price,
      final_price: pricing.final_price
    };

    const bookingResult = await Booking.create([bookingParams], { session });

    await session.commitTransaction();
    
    // 5. Emit event (stub)
    console.log(`[EVENT] New booking created: ${bookingResult[0]._id}. Matching walker ${walker_id}...`);

    return bookingResult[0];
  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
};

const getForUser = async (user) => {
  const query = user.is_walker 
    ? { walker_id: user.id }
    : { owner_id: user.id };
  return await Booking.find(query).populate('walker_id').populate('pet_ids');
};

const getById = async (id, user) => {
  const booking = await Booking.findById(id).populate('walker_id').populate('pet_ids');
  if (!booking) return null;

  // Authorization check
  if (user.is_walker && booking.walker_id.toString() !== user.id) return null;
  if (!user.is_walker && booking.owner_id.toString() !== user.id) return null;

  return booking;
};

const updateStatus = async (id, user, status) => {
  const booking = await getById(id, user);
  if (!booking) return null;

  // Validation
  if (status === 'confirmed' && (!user.is_walker || booking.status !== 'pending')) {
    throw new Error('Only walkers can confirm pending bookings');
  }

  // Use findOneAndUpdate to bypass the getById population logic above if we just want a simple update
  return await Booking.findByIdAndUpdate(id, { status }, { new: true });
};

module.exports = { create, getForUser, getById, updateStatus };
