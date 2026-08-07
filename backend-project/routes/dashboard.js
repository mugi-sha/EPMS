const router = require('express').Router();
const db     = require('../config/db');
const auth   = require('../middleware/auth');

router.get('/dashboard/stats', auth, async (_req, res) => {
  const [[{ totalEmployees }]] = await db.query('SELECT COUNT(*) AS totalEmployees FROM Employee');
  const [[{ totalDepartments }]] = await db.query('SELECT COUNT(*) AS totalDepartments FROM Department');
  const [[{ totalSalaries }]] = await db.query('SELECT COUNT(*) AS totalSalaries FROM Salary');
  const [[{ totalNetPaid }]] = await db.query('SELECT COALESCE(SUM(NetSalary),0) AS totalNetPaid FROM Salary');
  res.json({ totalEmployees, totalDepartments, totalSalaries, totalNetPaid: Number(totalNetPaid) });
});

module.exports = router;
