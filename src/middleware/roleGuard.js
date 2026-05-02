const isWalker = (req, res, next) => {
  if (!req.user || !req.user.is_walker) {
    return res.status(403).json({ error: 'Access denied: Walker role required' });
  }
  next();
};

const isOwner = (req, res, next) => {
  // This is a generic check. Specific resource ownership checks should be done in controllers or specific middleware.
  if (!req.user || req.user.is_walker) {
    return res.status(403).json({ error: 'Access denied: Owner role required' });
  }
  next();
};

module.exports = { isWalker, isOwner };
