require('dotenv').config();
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'EPMS',
});

connection.connect((err) => {
  if (err) {
    console.error('❌ Connection failed:', err.message);
    process.exit(1);
  }
  console.log('✓ Connected to database');

  const queries = `
    -- Insert Demo Departments
    INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary, TotalDeduction) VALUES
    ('IT001', 'Information Technology', 500000, 75000),
    ('HR002', 'Human Resources', 400000, 60000),
    ('FIN003', 'Finance', 450000, 67500),
    ('OPS004', 'Operations', 380000, 57000),
    ('MKT005', 'Marketing', 420000, 63000);

    -- Insert Demo Employees
    INSERT INTO Employee (EmployeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, HiredDate, DepartmentCode) VALUES
    ('E001', 'John', 'Smith', 'Senior Developer', '123 Tech Street, Kigali', '+250788123456', 'Male', '2020-01-15', 'IT001'),
    ('E002', 'Jane', 'Doe', 'HR Manager', '456 Business Ave, Kigali', '+250788234567', 'Female', '2019-03-20', 'HR002'),
    ('E003', 'Michael', 'Johnson', 'Finance Manager', '789 Finance Blvd, Kigali', '+250788345678', 'Male', '2021-06-10', 'FIN003'),
    ('E004', 'Sarah', 'Williams', 'Operations Lead', '321 Operations Rd, Kigali', '+250788456789', 'Female', '2020-11-05', 'OPS004'),
    ('E005', 'David', 'Brown', 'Marketing Specialist', '654 Marketing Way, Kigali', '+250788567890', 'Male', '2022-02-14', 'MKT005');

    -- Insert Demo Salaries
    INSERT INTO Salary (EmployeeNumber, GrossSalary, TotalDeduction, Month) VALUES
    ('E001', 500000, 75000, 'January 2025'),
    ('E002', 400000, 60000, 'January 2025'),
    ('E003', 450000, 67500, 'January 2025'),
    ('E004', 380000, 57000, 'January 2025'),
    ('E005', 420000, 63000, 'January 2025');
  `;

  connection.query(queries, (err) => {
    if (err) {
      console.error('❌ Failed to insert demo data:', err.message);
      connection.end();
      process.exit(1);
    }
    console.log('✓ Demo data inserted successfully!');
    console.log('📊 Database now contains:');
    console.log('   • 5 Departments');
    console.log('   • 5 Employees');
    console.log('   • 5 Salary Records');
    connection.end();
  });
});
