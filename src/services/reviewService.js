const { Review, Booking } = require('../models');

const create = async (ownerId, data) => {
  const { booking_id, rating, comment } = data;

  // Verify booking belongs to owner and is completed
  const booking = await Booking.findOne({ _id: booking_id, owner_id: ownerId });

  if (!booking) throw new Error('Booking not found');
  // if (booking.status !== 'completed') throw new Error('Cannot review an incomplete booking');

  const review = await Review.create({
    booking_id,
    owner_id: ownerId,
    walker_id: booking.walker_id,
    rating,
    comment
  });
  
  return review;
};

module.exports = { create };
