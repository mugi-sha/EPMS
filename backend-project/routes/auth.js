const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');
const db     = require('../config/db');
const auth   = require('../middleware/auth');

router.post('/auth/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ error: 'Username and password required' });
  const [rows] = await db.query('SELECT * FROM Users WHERE username = ?', [username]);
  const user = rows[0];
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign(
    { userId: user.id, username: user.username },
    process.env.JWT_SECRET || 'epms-secret',
    { expiresIn: '24h' }
  );
  res.json({ token, user: { id: user.id, username: user.username } });
});

router.get('/auth/me', auth, (req, res) => res.json(req.user));
module.exports = router;
