import { useState } from 'react';
import { useAuth } from './AuthContext';

export default function Login() {
  const { login, register } = useAuth();
  const [cadastro, setCadastro] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  async function enviar(e) {
    e.preventDefault();
    setErro('');
    try {
      if (cadastro) await register(nome, email, senha);
      else await login(email, senha);
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <main className="login">
      <form className="login-card" onSubmit={enviar}>
        <h1>Secretaria</h1>
        <p className="sub">{cadastro ? 'Crie seu acesso à secretaria.' : 'Entre para gerenciar alunos, turmas e matrículas.'}</p>
        {erro && <p className="alert" role="alert">{erro}</p>}
        {cadastro && (
          <label>Nome<input required value={nome} onChange={(e) => setNome(e.target.value)} /></label>
        )}
        <label>E-mail<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>Senha<input type="password" required minLength={6} value={senha} onChange={(e) => setSenha(e.target.value)} /></label>
        <button className="btn primary" type="submit">{cadastro ? 'Criar conta' : 'Entrar'}</button>
        <button className="link" type="button" onClick={() => { setCadastro(!cadastro); setErro(''); }}>
          {cadastro ? 'Já tenho conta' : 'Criar uma conta'}
        </button>
      </form>
    </main>
  );
}
