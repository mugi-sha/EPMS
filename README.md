# SmartPark EPMS — Local Setup Guide

**Employee Payroll Management System** for SmartPark (Rubavu District, Rwanda).

## Prerequisites

- Node.js 18+ (https://nodejs.org)
- MySQL 8+ (https://dev.mysql.com/downloads/mysql/)

---

## Step 1 — Set up the MySQL database

```bash
mysql -u root -p < backend-project/database/schema.sql
```

This creates the `EPMS` database with:
- Admin user: `admin` / `admin123`
- 4 departments: CW (Carwash), ST (Stock), MC (Mechanic), ADMS (Administration Staff)
- 4 sample employees + 3 salary records

---

## Step 2 — Configure the backend

Edit `backend-project/.env`:

```env
DB_PASSWORD=YOUR_MYSQL_PASSWORD   ← change this only
```

---

## Step 3 — Start the backend

```bash
cd backend-project
npm install
npm run dev
```

Backend runs at http://localhost:5000

---

## Step 4 — Start the frontend

Open a **second** terminal:

```bash
cd frontend-project
npm install
npm run dev
```

Open http://localhost:5173 → login with **admin / admin123**

---

## Features

| Page        | Operations                                       |
|-------------|--------------------------------------------------|
| Employees   | Register employees (INSERT)                      |
| Departments | Add departments (INSERT)                         |
| Salary      | Full CRUD — Record, View, Edit, Delete           |
| Reports     | Monthly payroll report (printable)               |
| Dashboard   | Live stats overview                              |

---

## Department Seed Data

| Code | Name                  | Gross Salary | Deduction  | Net Salary  |
|------|-----------------------|-------------|------------|-------------|
| CW   | Carwash               | 300,000 RWF | 20,000 RWF | 280,000 RWF |
| ST   | Stock                 | 200,000 RWF |  5,000 RWF | 195,000 RWF |
| MC   | Mechanic              | 450,000 RWF | 40,000 RWF | 410,000 RWF |
| ADMS | Administration Staff  | 600,000 RWF | 70,000 RWF | 530,000 RWF |

---

## Database Schema (ERD)

```
Department (DepartmentCode PK, DepartmentName, GrossSalary, TotalDeduction)
    |
    | 1 — M
    |
Employee (EmployeeNumber PK, FirstName, LastName, Position, Address,
          Telephone, Gender, HiredDate, DepartmentCode FK)
    |
    | 1 — M
    |
Salary (SalaryID PK, EmployeeNumber FK, GrossSalary, TotalDeduction,
        NetSalary [computed], Month)

Users (id PK, username, password)   — login only
```

---

## Troubleshooting

**Login fails?** Run `node seedAdmin.js` inside `backend-project/` to reset the admin password.

**MySQL connection error?** Verify `DB_PASSWORD` in `.env` matches your MySQL root password.

**Port conflict?** Change `PORT=5000` in `.env`, then update `vite.config.js` proxy target to match.
