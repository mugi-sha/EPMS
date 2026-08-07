import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { LayoutDashboard, Users, Building2, DollarSign, BarChart2, LogOut } from 'lucide-react';

const navItems = [
  { to: '/dashboard',   label: 'Dashboard',   icon: LayoutDashboard },
  { to: '/employees',   label: 'Employees',   icon: Users           },
  { to: '/departments', label: 'Departments', icon: Building2       },
  { to: '/salaries',    label: 'Salary',      icon: DollarSign      },
  { to: '/reports',     label: 'Reports',     icon: BarChart2       },
];

export default function Layout({ children }) {
  const { clearAuth, user } = useAuth();
  const navigate = useNavigate();
  function handleLogout() { clearAuth(); navigate('/login'); }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <aside className="w-64 flex-shrink-0 flex flex-col text-white"
             style={{ background: 'linear-gradient(180deg,#0f1f33 0%,#162d4a 100%)' }}>
        {/* Brand */}
        <div className="px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary-700 flex items-center justify-center">
              <Users size={18} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-sm leading-tight">SmartPark</p>
              <p className="text-white/40 text-xs">EPMS</p>
            </div>
          </div>
        </div>
        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? 'bg-primary-700 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}>
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
        {/* User/Logout */}
        <div className="px-3 pb-4 border-t border-white/10 pt-4">
          <p className="text-xs text-white/40 px-3 mb-2">Signed in as <span className="text-white/70">{user?.username}</span></p>
          <button onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-red-500/20 hover:text-red-400 transition-colors">
            <LogOut size={17} /> Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
