require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', require('./routes/auth'));
app.use('/api', require('./routes/departments'));
app.use('/api', require('./routes/employees'));
app.use('/api', require('./routes/salaries'));
app.use('/api', require('./routes/reports'));
app.use('/api', require('./routes/dashboard'));

app.get('/api/healthz', (_req, res) => res.json({ status: 'ok', system: 'EPMS' }));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`SmartPark EPMS backend running on http://localhost:${PORT}`));
