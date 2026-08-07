-- ============================================================
--  EPMS Database Schema & Seed Data
--  Run: mysql -u root -p < schema.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS EPMS;
USE EPMS;

-- Users (login)
CREATE TABLE IF NOT EXISTS Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Department
CREATE TABLE IF NOT EXISTS Department (
  DepartmentCode VARCHAR(10) PRIMARY KEY,
  DepartmentName VARCHAR(100) NOT NULL,
  GrossSalary DECIMAL(12,2) NOT NULL,
  TotalDeduction DECIMAL(12,2) NOT NULL DEFAULT 0
);

-- Employee
CREATE TABLE IF NOT EXISTS Employee (
  EmployeeNumber VARCHAR(20) PRIMARY KEY,
  FirstName VARCHAR(50) NOT NULL,
  LastName VARCHAR(50) NOT NULL,
  Position VARCHAR(100) NOT NULL,
  Address VARCHAR(200) NOT NULL,
  Telephone VARCHAR(20) NOT NULL,
  Gender ENUM('Male','Female','Other') NOT NULL,
  HiredDate DATE NOT NULL,
  DepartmentCode VARCHAR(10) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (DepartmentCode) REFERENCES Department(DepartmentCode) ON UPDATE CASCADE
);

-- Salary
CREATE TABLE IF NOT EXISTS Salary (
  SalaryID INT AUTO_INCREMENT PRIMARY KEY,
  EmployeeNumber VARCHAR(20) NOT NULL,
  GrossSalary DECIMAL(12,2) NOT NULL,
  TotalDeduction DECIMAL(12,2) NOT NULL DEFAULT 0,
  NetSalary DECIMAL(12,2) GENERATED ALWAYS AS (GrossSalary - TotalDeduction) STORED,
  Month VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (EmployeeNumber) REFERENCES Employee(EmployeeNumber) ON DELETE CASCADE
);

-- ============================================================
--  Seed Data
--  Admin password: admin123
-- ============================================================

INSERT INTO Users (username, password) VALUES
('admin', '$2b$10$mpAGYD8oyauiqaPHQPj1u.XVGbnKmiXufiMXuMIsk59r42mdJtdsO')
ON DUPLICATE KEY UPDATE username = username;

INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary, TotalDeduction) VALUES
('CW',   'Carwash',              300000.00, 20000.00),
('ST',   'Stock',                200000.00,  5000.00),
('MC',   'Mechanic',             450000.00, 40000.00),
('ADMS', 'Administration Staff', 600000.00, 70000.00)
ON DUPLICATE KEY UPDATE DepartmentCode = DepartmentCode;

-- Sample employees
INSERT IGNORE INTO Employee (EmployeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, HiredDate, DepartmentCode) VALUES
('EMP001', 'Jean',  'Baptiste', 'Car Washer',  'Rubavu', '0788100001', 'Male',   '2022-01-15', 'CW'),
('EMP002', 'Marie', 'Claire',   'Stock Clerk', 'Rubavu', '0788100002', 'Female', '2021-06-01', 'ST'),
('EMP003', 'Pierre','Mugisha',  'Mechanic',    'Rubavu', '0788100003', 'Male',   '2020-03-10', 'MC'),
('EMP004', 'Amina', 'Uwase',    'HR Manager',  'Rubavu', '0788100004', 'Female', '2019-09-20', 'ADMS');

-- Sample salaries
INSERT IGNORE INTO Salary (EmployeeNumber, GrossSalary, TotalDeduction, Month) VALUES
('EMP001', 300000.00, 20000.00, 'May 2025'),
('EMP002', 200000.00,  5000.00, 'May 2025'),
('EMP003', 450000.00, 40000.00, 'May 2025');
