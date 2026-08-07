const router = require('express').Router();
const db     = require('../config/db');
const auth   = require('../middleware/auth');

const SELECT_EMP = `
  SELECT e.*, d.DepartmentName, d.GrossSalary AS DeptGrossSalary, d.TotalDeduction AS DeptTotalDeduction
  FROM Employee e
  LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode
`;

// GET all
router.get('/employees', auth, async (_req, res) => {
  const [rows] = await db.query(SELECT_EMP + ' ORDER BY e.created_at DESC');
  res.json(rows);
});

// POST (INSERT only)
router.post('/employees', auth, async (req, res) => {
  const { employeeNumber, firstName, lastName, position, address, telephone, gender, hiredDate, departmentCode } = req.body;
  if (!employeeNumber || !firstName || !lastName || !position || !address || !telephone || !gender || !hiredDate || !departmentCode)
    return res.status(400).json({ error: 'All fields are required' });
  try {
    await db.query(
      'INSERT INTO Employee (EmployeeNumber,FirstName,LastName,Position,Address,Telephone,Gender,HiredDate,DepartmentCode) VALUES (?,?,?,?,?,?,?,?,?)',
      [employeeNumber, firstName, lastName, position, address, telephone, gender, hiredDate, departmentCode]
    );
    const [rows] = await db.query(SELECT_EMP + ' WHERE e.EmployeeNumber = ?', [employeeNumber]);
    res.status(201).json(rows[0]);
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Employee number already exists' });
    if (e.code === 'ER_NO_REFERENCED_ROW_2') return res.status(400).json({ error: 'Department code not found' });
    throw e;
  }
});

module.exports = router;
