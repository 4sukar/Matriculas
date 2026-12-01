const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const getToken = () => localStorage.getItem('token');
export const setToken = (t) => (t ? localStorage.setItem('token', t) : localStorage.removeItem('token'));

// Mensagem de erro legível (o Nest devolve array nos erros de validação)
function mensagem(data, status) {
  const m = data?.message;
  return Array.isArray(m) ? m.join(' · ') : m || `Erro ${status}`;
}

export async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    // Token vencido/inválido em rota protegida: força novo login
    if (res.status === 401 && !path.startsWith('/auth')) {
      setToken(null);
      window.dispatchEvent(new Event('auth:expired'));
    }
    throw new Error(mensagem(data, res.status));
  }
  return data;
}
