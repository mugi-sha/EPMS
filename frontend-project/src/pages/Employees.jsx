import { useState, useEffect } from 'react';
import Layout from '../components/Layout.jsx';
import { getEmployees, createEmployee, getDepartments } from '../services/api.js';
import { Plus, X, Users } from 'lucide-react';
import toast from 'react-hot-toast';

const GENDERS = ['Male','Female','Other'];
const POSITIONS = ['Car Washer','Mechanic','Stock Clerk','HR Manager','Accountant','Supervisor','Security Guard','Driver','Receptionist','Other'];

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [depts,     setDepts]     = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [showForm,  setShowForm]  = useState(false);
  const [saving,    setSaving]    = useState(false);
  const [form, setForm] = useState({
    employeeNumber:'', firstName:'', lastName:'', position:'Car Washer',
    address:'', telephone:'', gender:'Male', hiredDate:'', departmentCode:'',
  });

  useEffect(() => {
    Promise.all([getEmployees(), getDepartments()])
      .then(([e,d]) => { setEmployees(e.data); setDepts(d.data); })
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault(); setSaving(true);
    try {
      const { data } = await createEmployee(form);
      setEmployees(emp => [data, ...emp]);
      setForm({ employeeNumber:'', firstName:'', lastName:'', position:'Car Washer', address:'', telephone:'', gender:'Male', hiredDate:'', departmentCode:'' });
      setShowForm(false);
      toast.success('Employee registered');
    } catch (err) { toast.error(err.response?.data?.error || 'Failed to register employee'); }
    finally { setSaving(false); }
  }

  function inp(key) { return e => setForm(f => ({...f, [key]: e.target.value})); }
  const cls = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-700/30 focus:border-primary-700";

  return (
    <Layout>
      <div className="px-8 py-8 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Users size={22} className="text-primary-700" /> Employees</h1>
            <p className="text-gray-500 text-sm mt-1">{employees.length} employees registered</p>
          </div>
          <button onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary-700 text-white rounded-lg font-medium text-sm hover:bg-primary-600 transition-colors shadow-sm">
            <Plus size={16} /> Register Employee
          </button>
        </div>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 overflow-y-auto py-8">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900 text-lg">Register Employee</h2>
                <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Employee Number *</label>
                    <input className={cls} value={form.employeeNumber} onChange={inp('employeeNumber')} placeholder="e.g. EMP005" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
                    <select className={cls} value={form.departmentCode} onChange={inp('departmentCode')} required>
                      <option value="">Select</option>
                      {depts.map(d => <option key={d.DepartmentCode} value={d.DepartmentCode}>{d.DepartmentCode} — {d.DepartmentName}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                    <input className={cls} value={form.firstName} onChange={inp('firstName')} placeholder="First name" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                    <input className={cls} value={form.lastName} onChange={inp('lastName')} placeholder="Last name" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Position *</label>
                    <select className={cls} value={form.position} onChange={inp('position')} required>
                      {POSITIONS.map(p => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                    <select className={cls} value={form.gender} onChange={inp('gender')} required>
                      {GENDERS.map(g => <option key={g}>{g}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Telephone *</label>
                    <input className={cls} value={form.telephone} onChange={inp('telephone')} placeholder="0788000000" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hired Date *</label>
                    <input type="date" className={cls} value={form.hiredDate} onChange={inp('hiredDate')} required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                  <input className={cls} value={form.address} onChange={inp('address')} placeholder="District, Province" required />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
                  <button type="submit" disabled={saving} className="flex-1 py-2 bg-primary-700 text-white rounded-lg text-sm font-medium hover:bg-primary-600 disabled:opacity-60">
                    {saving ? 'Saving...' : 'Register'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  {['Emp #','Name','Position','Department','Gender','Telephone','Address','Hired Date'].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-medium text-gray-500 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading && <tr><td colSpan={8} className="px-4 py-12 text-center text-gray-400">Loading...</td></tr>}
                {!loading && employees.length === 0 && (
                  <tr><td colSpan={8} className="px-4 py-16 text-center">
                    <Users size={32} className="mx-auto text-gray-200 mb-3" />
                    <p className="text-gray-400 text-sm">No employees yet</p>
                    <button onClick={() => setShowForm(true)} className="mt-2 text-primary-700 text-sm hover:underline">Register first employee</button>
                  </td></tr>
                )}
                {employees.map(emp => (
                  <tr key={emp.EmployeeNumber} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-gray-700">{emp.EmployeeNumber}</td>
                    <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{emp.FirstName} {emp.LastName}</td>
                    <td className="px-4 py-3 text-gray-600">{emp.Position}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-cyan-50 text-cyan-700 border border-cyan-200">{emp.DepartmentCode}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{emp.Gender}</td>
                    <td className="px-4 py-3 text-gray-500">{emp.Telephone}</td>
                    <td className="px-4 py-3 text-gray-500">{emp.Address}</td>
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{emp.HiredDate?.slice?.(0,10)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}
