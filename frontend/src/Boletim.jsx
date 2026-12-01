import { useEffect, useState } from 'react';
import { api } from './api';

const rotulos = { APROVADO: 'Aprovado', REPROVADO: 'Reprovado', EM_ANDAMENTO: 'Em andamento' };

// Usa GET /relatorios/boletim/:alunoId (consulta com 4 tabelas)
export default function Boletim() {
  const [alunos, setAlunos] = useState([]);
  const [alunoId, setAlunoId] = useState('');
  const [boletim, setBoletim] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => { api('/alunos').then(setAlunos).catch((e) => setErro(e.message)); }, []);

  async function escolher(id) {
    setAlunoId(id);
    setBoletim(null);
    if (!id) return;
    try { setBoletim(await api(`/relatorios/boletim/${id}`)); setErro(''); }
    catch (e) { setErro(e.message); }
  }

  return (
    <section>
      <header className="page-head"><h1>Boletim</h1></header>
      {erro && <p className="alert" role="alert">{erro}</p>}
      <label className="inline">
        Aluno
        <select value={alunoId} onChange={(e) => escolher(e.target.value)}>
          <option value="">Selecione…</option>
          {alunos.map((a) => <option key={a.id} value={a.id}>{a.nome}</option>)}
        </select>
      </label>

      {boletim && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Disciplina</th><th>Turma</th><th>Carga (h)</th><th>Nota 1</th><th>Nota 2</th><th>Média</th><th>Situação</th></tr>
            </thead>
            <tbody>
              {boletim.disciplinas.map((d) => (
                <tr key={d.matriculaId}>
                  <td>{d.disciplina}</td><td>{d.turma} · {d.ano}</td><td>{d.cargaHoraria}</td>
                  <td>{d.nota1 ?? '—'}</td><td>{d.nota2 ?? '—'}</td><td>{d.media ?? '—'}</td>
                  <td><span className={`tag ${d.situacao}`}>{rotulos[d.situacao]}</span></td>
                </tr>
              ))}
              {boletim.disciplinas.length === 0 && (
                <tr><td colSpan="7" className="empty">Este aluno ainda não está matriculado em nenhuma turma.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
