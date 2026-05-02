const bcrypt = require('bcrypt');
const { User, Walker } = require('../models');
const mongoose = require('mongoose');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../utils/jwt');

// Quick RefreshToken model definition inline since it wasn't in index.js
const RefreshToken = mongoose.models.RefreshToken || mongoose.model('RefreshToken', new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  token: { type: String, required: true },
  expires_at: { type: Date, required: true }
}));

const register = async (req, res) => {
  const { name, email, phone, password, is_walker } = req.body;
  
  if (!name || !email || !phone || !password) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    
    // Check if email exists
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already exists' });

    const user = await User.create({
      name,
      email,
      phone,
      password_hash: passwordHash,
      is_walker: is_walker || false
    });

    // If walker, initialize walker profile
    if (user.is_walker) {
      await Walker.create({ user_id: user._id });
    }

    res.status(201).json(user.toJSON());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // Store refresh token
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);
    await RefreshToken.create({
      user_id: user._id,
      token: refreshToken,
      expires_at: expiresAt
    });

    // Set HTTP-only cookies
    res.cookie('token', accessToken, { httpOnly: true, path: '/', maxAge: 15 * 60 * 1000 });
    res.cookie('refreshToken', refreshToken, { httpOnly: true, path: '/', maxAge: 7 * 24 * 60 * 60 * 1000 });

    res.json({ user: { id: user._id, name: user.name, is_walker: user.is_walker } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const refresh = async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(400).json({ error: 'Refresh token required' });
  }

  try {
    const storedToken = await RefreshToken.findOne({ token: refreshToken });

    if (!storedToken || new Date() > storedToken.expires_at) {
      return res.status(403).json({ error: 'Invalid or expired refresh token' });
    }

    const decoded = verifyRefreshToken(refreshToken);
    const user = await User.findById(decoded.id);

    if (!user) return res.status(403).json({ error: 'User not found' });

    const newAccessToken = generateAccessToken(user);
    res.json({ accessToken: newAccessToken });
  } catch (err) {
    res.status(403).json({ error: 'Invalid refresh token' });
  }
};

const logout = async (req, res) => {
  const refreshToken = req.cookies?.refreshToken || req.body.refreshToken;
  try {
    if (refreshToken) await RefreshToken.deleteOne({ token: refreshToken });
    res.clearCookie('token');
    res.clearCookie('refreshToken');
    res.json({ message: 'Logged out successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const me = async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json({ user: { id: user._id, name: user.name, is_walker: user.is_walker } });
};

module.exports = { register, login, refresh, logout, me };
