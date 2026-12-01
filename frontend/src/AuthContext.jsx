import { createContext, useContext, useEffect, useState } from 'react';
import { api, getToken, setToken } from './api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [logado, setLogado] = useState(!!getToken());

  useEffect(() => {
    const sair = () => setLogado(false);
    window.addEventListener('auth:expired', sair);
    return () => window.removeEventListener('auth:expired', sair);
  }, []);

  async function login(email, senha) {
    const { access_token } = await api('/auth/login', { method: 'POST', body: { email, senha } });
    setToken(access_token);
    setLogado(true);
  }

  async function register(nome, email, senha) {
    await api('/auth/register', { method: 'POST', body: { nome, email, senha } });
    await login(email, senha);
  }

  function logout() {
    setToken(null);
    setLogado(false);
  }

  return <AuthContext.Provider value={{ logado, login, register, logout }}>{children}</AuthContext.Provider>;
}
