import { useState } from 'react';
import { useAuth } from './AuthContext';
import Login from './Login';
import CrudPage from './CrudPage';
import Boletim from './Boletim';
import { entities } from './entities';

const abas = [
  ...Object.entries(entities).map(([rota, cfg]) => ({ id: rota, titulo: cfg.titulo })),
  { id: 'boletim', titulo: 'Boletim' },
];

export default function App() {
  const { logado, logout } = useAuth();
  const [aba, setAba] = useState('alunos');

  if (!logado) return <Login />;

  return (
    <div className="shell">
      <aside>
        <div className="brand">Secretaria</div>
        <nav>
          {abas.map((a) => (
            <button key={a.id} className={aba === a.id ? 'active' : ''} onClick={() => setAba(a.id)}>
              {a.titulo}
            </button>
          ))}
        </nav>
        <button className="logout" onClick={logout}>Sair</button>
      </aside>
      <main>
        {aba === 'boletim' ? <Boletim /> : <CrudPage key={aba} rota={aba} config={entities[aba]} />}
      </main>
    </div>
  );
}
