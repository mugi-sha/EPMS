import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import Login       from './pages/Login.jsx';
import Dashboard   from './pages/Dashboard.jsx';
import Employees   from './pages/Employees.jsx';
import Departments from './pages/Departments.jsx';
import Salaries    from './pages/Salaries.jsx';
import Reports     from './pages/Reports.jsx';

function Guard({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();
  return (
    <Routes>
      <Route path="/login"       element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/dashboard"   element={<Guard><Dashboard /></Guard>} />
      <Route path="/employees"   element={<Guard><Employees /></Guard>} />
      <Route path="/departments" element={<Guard><Departments /></Guard>} />
      <Route path="/salaries"    element={<Guard><Salaries /></Guard>} />
      <Route path="/reports"     element={<Guard><Reports /></Guard>} />
      <Route path="*"            element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
