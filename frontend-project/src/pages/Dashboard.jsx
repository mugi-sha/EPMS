import { useState, useEffect } from 'react';
import Layout from '../components/Layout.jsx';
import { getDashboardStats } from '../services/api.js';
import { Users, Building2, DollarSign, TrendingUp, LayoutDashboard } from 'lucide-react';

function StatCard({ title, value, icon: Icon, bg, sub }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${bg}`}>
        <Icon size={22} className="text-white" />
      </div>
      <div>
        <p className="text-gray-500 text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-0.5">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { getDashboardStats().then(r => setStats(r.data)).finally(() => setLoading(false)); }, []);
  const fmt = n => n != null ? Number(n).toLocaleString() + ' RWF' : '0 RWF';

  return (
    <Layout>
      <div className="px-8 py-8 max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <LayoutDashboard size={24} className="text-primary-700" /> Dashboard
          </h1>
          <p className="text-gray-500 text-sm mt-1">SmartPark Employee Payroll overview</p>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_,i) => <div key={i} className="bg-white border rounded-xl p-6 animate-pulse h-28" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Employees"   value={stats?.totalEmployees ?? 0}   icon={Users}      bg="bg-blue-700" />
            <StatCard title="Departments"       value={stats?.totalDepartments ?? 0} icon={Building2}  bg="bg-primary-700" />
            <StatCard title="Salary Records"    value={stats?.totalSalaries ?? 0}    icon={DollarSign} bg="bg-green-600" sub="All time" />
            <StatCard title="Total Net Paid"    value={fmt(stats?.totalNetPaid)}      icon={TrendingUp} bg="bg-purple-600" sub="All-time" />
          </div>
        )}

        <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-3">Payroll Workflow</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-gray-500">
            {[
              ['1','Add departments on the Departments page'],
              ['2','Register employees on the Employees page'],
              ['3','Record monthly salaries on the Salary page'],
            ].map(([n,t]) => (
              <div key={n} className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-primary-700/10 text-primary-700 text-xs flex items-center justify-center font-bold shrink-0 mt-0.5">{n}</span>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
