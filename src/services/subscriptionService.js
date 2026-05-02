const { Subscription } = require('../models');

const getAll = async (ownerId) => {
  return await Subscription.find({ owner_id: ownerId });
};

const pause = async (id, ownerId) => {
  return await Subscription.findOneAndUpdate(
    { _id: id, owner_id: ownerId },
    { status: 'paused' },
    { new: true }
  );
};

const deleteSub = async (id, ownerId) => {
  const result = await Subscription.findOneAndDelete({ _id: id, owner_id: ownerId });
  return result !== null;
};

module.exports = { getAll, pause, deleteSub };
