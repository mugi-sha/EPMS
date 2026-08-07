const router = require('express').Router();
const db     = require('../config/db');
const auth   = require('../middleware/auth');

// GET /api/reports/payroll?month=May+2025
router.get('/reports/payroll', auth, async (req, res) => {
  const { month } = req.query;
  let sql = `
    SELECT
      e.EmployeeNumber, e.FirstName, e.LastName, e.Position,
      d.DepartmentName, d.DepartmentCode,
      s.GrossSalary, s.TotalDeduction, s.NetSalary, s.Month
    FROM Salary s
    INNER JOIN Employee e ON s.EmployeeNumber = e.EmployeeNumber
    INNER JOIN Department d ON e.DepartmentCode = d.DepartmentCode
  `;
  const params = [];
  if (month) { sql += ' WHERE s.Month = ?'; params.push(month); }
  sql += ' ORDER BY d.DepartmentName, e.LastName';
  const [rows] = await db.query(sql, params);
  res.json(rows.map(r => ({
    employeeNumber: r.EmployeeNumber,
    firstName: r.FirstName,
    lastName: r.LastName,
    position: r.Position,
    departmentName: r.DepartmentName,
    grossSalary: Number(r.GrossSalary),
    totalDeduction: Number(r.TotalDeduction),
    netSalary: Number(r.NetSalary),
    month: r.Month,
  })));
});

// GET available months
router.get('/reports/months', auth, async (_req, res) => {
  const [rows] = await db.query('SELECT DISTINCT Month FROM Salary ORDER BY created_at DESC');
  res.json(rows.map(r => r.Month));
});

module.exports = router;
