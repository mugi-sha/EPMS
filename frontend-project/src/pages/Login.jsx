import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Users } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const { saveAuth } = useAuth();
  const [form, setForm]       = useState({ username: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const { data } = await login(form);
      saveAuth(data.token, data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid username or password');
    } finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen flex items-center justify-center"
         style={{ background: 'linear-gradient(135deg,#0f1f33 0%,#1e3a5f 60%,#0e7490 100%)' }}>
      <div className="w-full max-w-md px-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
               style={{ background: 'rgba(14,116,144,0.25)', border: '1px solid rgba(14,116,144,0.4)' }}>
            <Users size={32} className="text-cyan-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">SmartPark</h1>
          <p className="text-white/50 text-sm mt-1">Employee Payroll Management System</p>
        </div>
        <div className="rounded-2xl p-8" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
          <h2 className="text-white font-semibold text-lg mb-6">Sign in to your account</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white/70 mb-1.5">Username</label>
              <input type="text" value={form.username}
                onChange={e => setForm(f => ({...f, username: e.target.value}))}
                placeholder="admin" required
                className="w-full px-4 py-2.5 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                style={{ background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.15)' }} />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/70 mb-1.5">Password</label>
              <input type="password" value={form.password}
                onChange={e => setForm(f => ({...f, password: e.target.value}))}
                placeholder="••••••••" required
                className="w-full px-4 py-2.5 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                style={{ background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.15)' }} />
            </div>
            {error && <div className="text-red-400 text-sm rounded-lg px-4 py-2.5" style={{ background: 'rgba(248,113,113,0.10)', border: '1px solid rgba(248,113,113,0.20)' }}>{error}</div>}
            <button type="submit" disabled={loading}
              className="w-full py-2.5 bg-primary-700 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors disabled:opacity-60 mt-2">
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
          <p className="text-white/30 text-xs text-center mt-6">Default: admin / admin123</p>
        </div>
      </div>
    </div>
  );
}
