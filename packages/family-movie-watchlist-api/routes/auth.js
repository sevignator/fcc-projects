import express from 'express';
import jwt from 'jsonwebtoken';

import { findByUsername } from '../utils/db.js';

const router = express.Router();

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({
      error: 'Missing credentials',
    });
  }

  const user = findByUsername(username);
  if (!user) {
    return res.status(401).json({
      error: 'User not found',
    });
  }
  if (password !== user._password) {
    return res.status(401).json({
      error: 'Incorrect password',
    });
  }

  const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '1d' });
  return res.status(200).json({
    token,
  });
});

export default router;
