import { createContext, useContext, useState } from 'react';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user,  setUser]  = useState(() => { try { return JSON.parse(localStorage.getItem('epms_user')); } catch { return null; } });
  const [token, setToken] = useState(() => localStorage.getItem('epms_token'));
  function saveAuth(tok, usr) {
    localStorage.setItem('epms_token', tok);
    localStorage.setItem('epms_user', JSON.stringify(usr));
    setToken(tok); setUser(usr);
  }
  function clearAuth() {
    localStorage.removeItem('epms_token');
    localStorage.removeItem('epms_user');
    setToken(null); setUser(null);
  }
  return (
    <AuthContext.Provider value={{ user, token, saveAuth, clearAuth, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);
