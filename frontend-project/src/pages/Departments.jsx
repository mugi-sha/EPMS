import { useState, useEffect } from 'react';
import Layout from '../components/Layout.jsx';
import { getDepartments, createDepartment } from '../services/api.js';
import { Plus, X, Building2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Departments() {
  const [depts,   setDepts]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm,setShowForm]= useState(false);
  const [form,    setForm]    = useState({ departmentCode:'', departmentName:'', grossSalary:'', totalDeduction:'' });
  const [saving,  setSaving]  = useState(false);

  useEffect(() => { getDepartments().then(r => setDepts(r.data)).finally(() => setLoading(false)); }, []);

  async function handleSubmit(e) {
    e.preventDefault(); setSaving(true);
    try {
      const { data } = await createDepartment({
        departmentCode: form.departmentCode,
        departmentName: form.departmentName,
        grossSalary: parseFloat(form.grossSalary),
        totalDeduction: parseFloat(form.totalDeduction || 0),
      });
      setDepts(d => [...d, data]);
      setForm({ departmentCode:'', departmentName:'', grossSalary:'', totalDeduction:'' });
      setShowForm(false);
      toast.success('Department added');
    } catch (err) { toast.error(err.response?.data?.error || 'Failed to add department'); }
    finally { setSaving(false); }
  }

  const COLORS = ['bg-blue-700','bg-teal-600','bg-purple-600','bg-amber-600','bg-green-600','bg-rose-600'];

  return (
    <Layout>
      <div className="px-8 py-8 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Building2 size={22} className="text-primary-700" /> Departments</h1>
            <p className="text-gray-500 text-sm mt-1">{depts.length} departments registered</p>
          </div>
          <button onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary-700 text-white rounded-lg font-medium text-sm hover:bg-primary-600 transition-colors shadow-sm">
            <Plus size={16} /> Add Department
          </button>
        </div>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900 text-lg">Add Department</h2>
                <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Department Code *</label>
                    <input className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-700/30 focus:border-primary-700"
                      value={form.departmentCode} onChange={e => setForm(f=>({...f,departmentCode:e.target.value.toUpperCase()}))}
                      placeholder="e.g. CW" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Department Name *</label>
                    <input className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-700/30 focus:border-primary-700"
                      value={form.departmentName} onChange={e => setForm(f=>({...f,departmentName:e.target.value}))}
                      placeholder="e.g. Carwash" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gross Salary (RWF) *</label>
                    <input type="number" min="0" step="1000"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-700/30 focus:border-primary-700"
                      value={form.grossSalary} onChange={e => setForm(f=>({...f,grossSalary:e.target.value}))}
                      placeholder="300000" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Total Deduction (RWF)</label>
                    <input type="number" min="0" step="1000"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-700/30 focus:border-primary-700"
                      value={form.totalDeduction} onChange={e => setForm(f=>({...f,totalDeduction:e.target.value}))}
                      placeholder="20000" />
                  </div>
                </div>
                {form.grossSalary && (
                  <div className="bg-gray-50 rounded-lg px-4 py-3 text-sm">
                    <span className="text-gray-500">Net Salary: </span>
                    <span className="font-bold text-primary-700">
                      {(parseFloat(form.grossSalary||0) - parseFloat(form.totalDeduction||0)).toLocaleString()} RWF
                    </span>
                  </div>
                )}
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
                  <button type="submit" disabled={saving} className="flex-1 py-2 bg-primary-700 text-white rounded-lg text-sm font-medium hover:bg-primary-600 disabled:opacity-60">
                    {saving ? 'Saving...' : 'Add Department'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_,i) => <div key={i} className="bg-white border rounded-xl p-6 animate-pulse h-44" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {depts.map((d,i) => (
              <div key={d.DepartmentCode} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-10 h-10 rounded-xl ${COLORS[i%COLORS.length]} flex items-center justify-center mb-3`}>
                  <Building2 size={18} className="text-white" />
                </div>
                <span className="inline-flex px-2 py-0.5 rounded text-xs font-mono font-semibold bg-gray-100 text-gray-600 mb-2">{d.DepartmentCode}</span>
                <h3 className="font-semibold text-gray-900 text-sm">{d.DepartmentName}</h3>
                <div className="mt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between"><span className="text-gray-400">Gross</span><span className="font-medium text-gray-700">{Number(d.GrossSalary).toLocaleString()} RWF</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Deduction</span><span className="font-medium text-red-500">- {Number(d.TotalDeduction).toLocaleString()} RWF</span></div>
                  <div className="flex justify-between border-t border-gray-100 pt-1.5 mt-1.5">
                    <span className="text-gray-500 font-medium">Net</span>
                    <span className="font-bold text-green-700">{(Number(d.GrossSalary)-Number(d.TotalDeduction)).toLocaleString()} RWF</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
