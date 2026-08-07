import { useState, useEffect } from 'react';
import Layout from '../components/Layout.jsx';
import { getPayrollReport, getMonths } from '../services/api.js';
import { BarChart2, Search, Printer } from 'lucide-react';

export default function Reports() {
  const [months,  setMonths]  = useState([]);
  const [month,   setMonth]   = useState('');
  const [rows,    setRows]    = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetched, setFetched] = useState(false);
  const [error,   setError]   = useState('');

  useEffect(() => { getMonths().then(r => { setMonths(r.data); if (r.data.length) setMonth(r.data[0]); }); }, []);

  async function handleGenerate() {
    setLoading(true); setError(''); setRows([]);
    try {
      const { data } = await getPayrollReport(month || undefined);
      setRows(data); setFetched(true);
    } catch { setError('Failed to load payroll report'); }
    finally { setLoading(false); }
  }

  const totalNet = rows.reduce((s, r) => s + Number(r.netSalary), 0);
  const totalGross = rows.reduce((s, r) => s + Number(r.grossSalary), 0);
  const totalDed   = rows.reduce((s, r) => s + Number(r.totalDeduction), 0);

  return (
    <Layout>
      <div className="px-8 py-8 max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><BarChart2 size={22} className="text-primary-700" /> Reports</h1>
          <p className="text-gray-500 text-sm mt-1">Monthly employee payroll report</p>
        </div>

        {/* Controls */}
        <div className="flex items-end gap-3 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Month</label>
            <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-700/30 focus:border-primary-700 min-w-[200px]"
              value={month} onChange={e => setMonth(e.target.value)}>
              <option value="">All months</option>
              {months.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <button onClick={handleGenerate} disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-primary-700 text-white rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors disabled:opacity-60">
            <Search size={15} /> {loading ? 'Loading...' : 'Generate Report'}
          </button>
          {rows.length > 0 && (
            <button onClick={() => window.print()}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
              <Printer size={15} /> Print
            </button>
          )}
        </div>

        {error && <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">{error}</div>}

        {rows.length > 0 && (
          <>
            {/* Summary cards */}
            <div className="grid grid-cols-3 gap-4 mb-5">
              {[
                { label:'Employees', value: rows.length, color:'text-gray-900' },
                { label:'Total Gross', value: totalGross.toLocaleString()+' RWF', color:'text-gray-700' },
                { label:'Total Net Paid', value: totalNet.toLocaleString()+' RWF', color:'text-green-700' },
              ].map(c => (
                <div key={c.label} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm text-center">
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{c.label}</p>
                  <p className={`text-xl font-bold ${c.color}`}>{c.value}</p>
                </div>
              ))}
            </div>

            {/* Title for print */}
            <div className="hidden print:block text-center mb-4">
              <h2 className="text-xl font-bold">SmartPark EPMS — Monthly Payroll Report</h2>
              {month && <p className="text-gray-500 text-sm mt-1">{month}</p>}
            </div>

            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden print:shadow-none">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    {['#','First Name','Last Name','Position','Department','Month','Gross Salary','Deduction','Net Salary'].map(h => (
                      <th key={h} className="text-left px-4 py-3 font-medium text-gray-500 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                      <td className="px-4 py-3 text-gray-400 text-xs">{i+1}</td>
                      <td className="px-4 py-3 font-medium text-gray-900">{r.firstName}</td>
                      <td className="px-4 py-3 font-medium text-gray-900">{r.lastName}</td>
                      <td className="px-4 py-3 text-gray-600">{r.position}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-cyan-50 text-cyan-700 border border-cyan-200">{r.departmentName}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{r.month}</td>
                      <td className="px-4 py-3 text-gray-700">{Number(r.grossSalary).toLocaleString()} RWF</td>
                      <td className="px-4 py-3 text-red-500">- {Number(r.totalDeduction).toLocaleString()} RWF</td>
                      <td className="px-4 py-3 font-bold text-green-700">{Number(r.netSalary).toLocaleString()} RWF</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-gray-50 border-t border-gray-200">
                    <td colSpan={6} className="px-4 py-3 font-semibold text-gray-700">Totals</td>
                    <td className="px-4 py-3 font-bold text-gray-800">{totalGross.toLocaleString()} RWF</td>
                    <td className="px-4 py-3 font-bold text-red-600">- {totalDed.toLocaleString()} RWF</td>
                    <td className="px-4 py-3 font-bold text-green-700 text-base">{totalNet.toLocaleString()} RWF</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </>
        )}

        {fetched && rows.length === 0 && (
          <div className="bg-white border border-gray-200 rounded-xl py-16 text-center">
            <BarChart2 size={32} className="mx-auto text-gray-200 mb-3" />
            <p className="text-gray-400 text-sm">No payroll data for {month || 'all months'}</p>
          </div>
        )}

        {!fetched && (
          <div className="bg-white border border-gray-200 rounded-xl py-16 text-center">
            <BarChart2 size={32} className="mx-auto text-gray-200 mb-3" />
            <p className="text-gray-400 text-sm">Select a month and click Generate Report</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
