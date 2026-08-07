import { useState, useEffect } from 'react';
import Layout from '../components/Layout.jsx';
import { getSalaries, createSalary, updateSalary, deleteSalary, getEmployees, getDepartments } from '../services/api.js';
import { Plus, X, Pencil, Trash2, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';

const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];
const currentYear = new Date().getFullYear();
const MONTH_OPTIONS = MONTHS.flatMap(m => [currentYear, currentYear-1].map(y => `${m} ${y}`));

export default function Salaries() {
  const [salaries,  setSalaries]  = useState([]);
  const [employees, setEmployees] = useState([]);
  const [depts,     setDepts]     = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [showForm,  setShowForm]  = useState(false);
  const [editItem,  setEditItem]  = useState(null);
  const [deleteId,  setDeleteId]  = useState(null);
  const [saving,    setSaving]    = useState(false);
  const [deleting,  setDeleting]  = useState(false);
  const [form, setForm] = useState({ employeeNumber:'', grossSalary:'', totalDeduction:'', month: '' });

  useEffect(() => {
    Promise.all([getSalaries(), getEmployees(), getDepartments()])
      .then(([s, e, d]) => { setSalaries(s.data); setEmployees(e.data); setDepts(d.data); })
      .finally(() => setLoading(false));
  }, []);

  function autoFill(empNum) {
    const emp = employees.find(e => e.EmployeeNumber === empNum);
    const dept = emp ? depts.find(d => d.DepartmentCode === emp.DepartmentCode) : null;
    setForm(f => ({
      ...f,
      employeeNumber: empNum,
      grossSalary: dept ? String(Number(dept.GrossSalary)) : f.grossSalary,
      totalDeduction: dept ? String(Number(dept.TotalDeduction)) : f.totalDeduction,
    }));
  }

  function openEdit(s) {
    setEditItem(s);
    setForm({ employeeNumber: s.employeeNumber, grossSalary: String(s.grossSalary), totalDeduction: String(s.totalDeduction), month: s.month });
  }

  async function handleCreate(e) {
    e.preventDefault(); setSaving(true);
    try {
      const { data } = await createSalary({ employeeNumber: form.employeeNumber, grossSalary: parseFloat(form.grossSalary), totalDeduction: parseFloat(form.totalDeduction||0), month: form.month });
      setSalaries(s => [data, ...s]);
      setShowForm(false);
      setForm({ employeeNumber:'', grossSalary:'', totalDeduction:'', month:'' });
      toast.success('Salary recorded');
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setSaving(false); }
  }

  async function handleUpdate(e) {
    e.preventDefault(); setSaving(true);
    try {
      const { data } = await updateSalary(editItem.id, { employeeNumber: form.employeeNumber, grossSalary: parseFloat(form.grossSalary), totalDeduction: parseFloat(form.totalDeduction||0), month: form.month });
      setSalaries(s => s.map(x => x.id === editItem.id ? data : x));
      setEditItem(null);
      toast.success('Salary updated');
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setSaving(false); }
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteSalary(deleteId);
      setSalaries(s => s.filter(x => x.id !== deleteId));
      setDeleteId(null);
      toast.success('Salary record deleted');
    } catch { toast.error('Failed to delete'); }
    finally { setDeleting(false); }
  }

  const cls = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-700/30 focus:border-primary-700";
  const net = (parseFloat(form.grossSalary||0) - parseFloat(form.totalDeduction||0));

  function FormBody({ onSubmit, isPending, label, onClose }) {
    return (
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Employee *</label>
          <select className={cls} value={form.employeeNumber} onChange={e => autoFill(e.target.value)} required>
            <option value="">Select employee</option>
            {employees.map(emp => <option key={emp.EmployeeNumber} value={emp.EmployeeNumber}>{emp.EmployeeNumber} — {emp.FirstName} {emp.LastName} ({emp.DepartmentCode})</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Month *</label>
          <select className={cls} value={form.month} onChange={e => setForm(f => ({...f, month: e.target.value}))} required>
            <option value="">Select month</option>
            {MONTH_OPTIONS.map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gross Salary (RWF) *</label>
            <input type="number" min="0" step="1000" className={cls}
              value={form.grossSalary} onChange={e => setForm(f => ({...f, grossSalary: e.target.value}))} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Total Deduction (RWF)</label>
            <input type="number" min="0" step="500" className={cls}
              value={form.totalDeduction} onChange={e => setForm(f => ({...f, totalDeduction: e.target.value}))} />
          </div>
        </div>
        {form.grossSalary && (
          <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 flex items-center justify-between text-sm">
            <span className="text-green-700">Net Salary</span>
            <span className="font-bold text-green-800 text-base">{net.toLocaleString()} RWF</span>
          </div>
        )}
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="flex-1 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
          <button type="submit" disabled={isPending} className="flex-1 py-2 bg-primary-700 text-white rounded-lg text-sm font-medium hover:bg-primary-600 disabled:opacity-60">
            {isPending ? 'Saving...' : label}
          </button>
        </div>
      </form>
    );
  }

  return (
    <Layout>
      <div className="px-8 py-8 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><DollarSign size={22} className="text-primary-700" /> Salary</h1>
            <p className="text-gray-500 text-sm mt-1">Full CRUD — record, edit, and delete salary entries</p>
          </div>
          <button onClick={() => { setForm({ employeeNumber:'', grossSalary:'', totalDeduction:'', month:'' }); setShowForm(true); }}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary-700 text-white rounded-lg font-medium text-sm hover:bg-primary-600 transition-colors shadow-sm">
            <Plus size={16} /> Record Salary
          </button>
        </div>

        {/* Create modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900 text-lg">Record Salary</h2>
                <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
              </div>
              <FormBody onSubmit={handleCreate} isPending={saving} label="Record Salary" onClose={() => setShowForm(false)} />
            </div>
          </div>
        )}

        {/* Edit modal */}
        {editItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900 text-lg">Edit Salary #{editItem.id}</h2>
                <button onClick={() => setEditItem(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
              </div>
              <FormBody onSubmit={handleUpdate} isPending={saving} label="Save Changes" onClose={() => setEditItem(null)} />
            </div>
          </div>
        )}

        {/* Delete confirm */}
        {deleteId != null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4 p-6 text-center">
              <Trash2 size={32} className="mx-auto text-red-500 mb-3" />
              <h2 className="font-semibold text-gray-900 text-lg mb-1">Delete Salary Record?</h2>
              <p className="text-gray-500 text-sm mb-6">This will permanently delete salary record #{deleteId}.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="flex-1 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
                <button onClick={handleDelete} disabled={deleting}
                  className="flex-1 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-500 disabled:opacity-60">
                  {deleting ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  {['#','Employee','Department','Month','Gross Salary','Deduction','Net Salary','Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-medium text-gray-500 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading && <tr><td colSpan={8} className="px-4 py-12 text-center text-gray-400">Loading...</td></tr>}
                {!loading && salaries.length === 0 && (
                  <tr><td colSpan={8} className="px-4 py-16 text-center">
                    <DollarSign size={32} className="mx-auto text-gray-200 mb-3" />
                    <p className="text-gray-400 text-sm">No salary records yet</p>
                  </td></tr>
                )}
                {salaries.map(s => (
                  <tr key={s.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3 text-gray-400 font-mono text-xs">#{s.id}</td>
                    <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{s.employee?.firstName} {s.employee?.lastName}</td>
                    <td className="px-4 py-3"><span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-cyan-50 text-cyan-700 border border-cyan-200">{s.employee?.departmentName ?? s.employee?.departmentCode}</span></td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{s.month}</td>
                    <td className="px-4 py-3 text-gray-700">{Number(s.grossSalary).toLocaleString()} RWF</td>
                    <td className="px-4 py-3 text-red-500">- {Number(s.totalDeduction).toLocaleString()} RWF</td>
                    <td className="px-4 py-3 font-bold text-green-700">{Number(s.netSalary).toLocaleString()} RWF</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => openEdit(s)} className="p-1.5 text-gray-400 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors"><Pencil size={14} /></button>
                        <button onClick={() => setDeleteId(s.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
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
