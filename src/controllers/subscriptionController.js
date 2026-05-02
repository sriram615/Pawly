const subscriptionService = require('../services/subscriptionService');

const getAll = async (req, res) => {
  try {
    const subs = await subscriptionService.getAll(req.user.id);
    res.json(subs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const pause = async (req, res) => {
  try {
    const sub = await subscriptionService.pause(req.params.id, req.user.id);
    if (!sub) return res.status(404).json({ error: 'Subscription not found' });
    res.json(sub);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteSub = async (req, res) => {
  try {
    const success = await subscriptionService.deleteSub(req.params.id, req.user.id);
    if (!success) return res.status(404).json({ error: 'Subscription not found' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, pause, deleteSub };
