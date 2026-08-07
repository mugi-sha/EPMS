const router = require('express').Router();
const db     = require('../config/db');
const auth   = require('../middleware/auth');

// GET all
router.get('/departments', auth, async (_req, res) => {
  const [rows] = await db.query('SELECT * FROM Department ORDER BY DepartmentName');
  res.json(rows.map(d => ({ ...d, GrossSalary: Number(d.GrossSalary), TotalDeduction: Number(d.TotalDeduction) })));
});

// POST (INSERT only)
router.post('/departments', auth, async (req, res) => {
  const { departmentCode, departmentName, grossSalary, totalDeduction } = req.body;
  if (!departmentCode || !departmentName || !grossSalary)
    return res.status(400).json({ error: 'All fields are required' });
  try {
    await db.query(
      'INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary, TotalDeduction) VALUES (?,?,?,?)',
      [departmentCode.toUpperCase(), departmentName, grossSalary, totalDeduction || 0]
    );
    const [rows] = await db.query('SELECT * FROM Department WHERE DepartmentCode = ?', [departmentCode.toUpperCase()]);
    res.status(201).json(rows[0]);
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Department code already exists' });
    throw e;
  }
});

module.exports = router;
