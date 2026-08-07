const router = require('express').Router();
const db     = require('../config/db');
const auth   = require('../middleware/auth');

const SELECT_SAL = `
  SELECT
    s.SalaryID, s.EmployeeNumber, s.GrossSalary, s.TotalDeduction, s.NetSalary, s.Month, s.created_at,
    e.FirstName, e.LastName, e.Position, e.DepartmentCode,
    d.DepartmentName
  FROM Salary s
  LEFT JOIN Employee e ON s.EmployeeNumber = e.EmployeeNumber
  LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode
`;

function fmtRow(r) {
  return {
    id: r.SalaryID,
    employeeNumber: r.EmployeeNumber,
    grossSalary: Number(r.GrossSalary),
    totalDeduction: Number(r.TotalDeduction),
    netSalary: Number(r.NetSalary),
    month: r.Month,
    createdAt: r.created_at,
    employee: {
      firstName: r.FirstName,
      lastName: r.LastName,
      position: r.Position,
      departmentCode: r.DepartmentCode,
      departmentName: r.DepartmentName,
    },
  };
}

// GET all
router.get('/salaries', auth, async (_req, res) => {
  const [rows] = await db.query(SELECT_SAL + ' ORDER BY s.created_at DESC');
  res.json(rows.map(fmtRow));
});

// GET one
router.get('/salaries/:id', auth, async (req, res) => {
  const [rows] = await db.query(SELECT_SAL + ' WHERE s.SalaryID = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Not found' });
  res.json(fmtRow(rows[0]));
});

// POST (INSERT)
router.post('/salaries', auth, async (req, res) => {
  const { employeeNumber, grossSalary, totalDeduction, month } = req.body;
  if (!employeeNumber || !grossSalary || !month)
    return res.status(400).json({ error: 'Employee, gross salary and month are required' });
  const [result] = await db.query(
    'INSERT INTO Salary (EmployeeNumber, GrossSalary, TotalDeduction, Month) VALUES (?,?,?,?)',
    [employeeNumber, grossSalary, totalDeduction || 0, month]
  );
  const [rows] = await db.query(SELECT_SAL + ' WHERE s.SalaryID = ?', [result.insertId]);
  res.status(201).json(fmtRow(rows[0]));
});

// PUT (UPDATE)
router.put('/salaries/:id', auth, async (req, res) => {
  const { employeeNumber, grossSalary, totalDeduction, month } = req.body;
  await db.query(
    'UPDATE Salary SET EmployeeNumber=?, GrossSalary=?, TotalDeduction=?, Month=? WHERE SalaryID=?',
    [employeeNumber, grossSalary, totalDeduction || 0, month, req.params.id]
  );
  const [rows] = await db.query(SELECT_SAL + ' WHERE s.SalaryID = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Not found' });
  res.json(fmtRow(rows[0]));
});

// DELETE
router.delete('/salaries/:id', auth, async (req, res) => {
  const [result] = await db.query('DELETE FROM Salary WHERE SalaryID = ?', [req.params.id]);
  if (!result.affectedRows) return res.status(404).json({ error: 'Not found' });
  res.sendStatus(204);
});

module.exports = router;
