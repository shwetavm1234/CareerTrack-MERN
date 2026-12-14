import { createContext, useContext, useEffect, useState } from 'react';
import api, { getError } from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem('careertrack_token');
    if (!token) { setLoading(false); return; }
    api.get('/auth/me').then(({ data }) => setUser(data.user))
      .catch(() => localStorage.removeItem('careertrack_token')).finally(() => setLoading(false));
  }, []);
  async function authenticate(path, payload) {
    try {
      const { data } = await api.post(`/auth/${path}`, payload);
      localStorage.setItem('careertrack_token', data.token);
      setUser(data.user);
      return data;
    } catch (error) { throw new Error(getError(error)); }
  }
  const value = {
    user, loading,
    register: payload => authenticate('register', payload),
    login: payload => authenticate('login', payload),
    logout: () => { localStorage.removeItem('careertrack_token'); setUser(null); }
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
