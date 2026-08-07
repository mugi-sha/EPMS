import axios from 'axios';
const api = axios.create({ baseURL: '/api' });
api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('epms_token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});
api.interceptors.response.use(r => r, err => {
  if (err.response?.status === 401) {
    localStorage.removeItem('epms_token');
    localStorage.removeItem('epms_user');
    window.location.href = '/login';
  }
  return Promise.reject(err);
});

export const login              = (d)        => api.post('/auth/login', d);
export const getDashboardStats  = ()         => api.get('/dashboard/stats');
export const getDepartments     = ()         => api.get('/departments');
export const createDepartment   = (d)        => api.post('/departments', d);
export const getEmployees       = ()         => api.get('/employees');
export const createEmployee     = (d)        => api.post('/employees', d);
export const getSalaries        = ()         => api.get('/salaries');
export const createSalary       = (d)        => api.post('/salaries', d);
export const updateSalary       = (id, d)    => api.put(`/salaries/${id}`, d);
export const deleteSalary       = (id)       => api.delete(`/salaries/${id}`);
export const getPayrollReport   = (month)    => api.get('/reports/payroll', { params: { month } });
export const getMonths          = ()         => api.get('/reports/months');
export default api;
