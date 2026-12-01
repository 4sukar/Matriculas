import { useCallback, useEffect, useState } from 'react';
import { api } from './api';

export default function CrudPage({ rota, config }) {
  const [itens, setItens] = useState([]);
  const [opcoes, setOpcoes] = useState({}); // listas para os <select>
  const [form, setForm] = useState(null); // null = fechado; { id?, valores }
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(true);

  const camposCriar = config.camposCriar || config.campos;
  const camposEditar = config.camposEditar || config.campos;

  const carregar = useCallback(async () => {
    setCarregando(true);
    try {
      setItens(await api(`/${rota}`));
      const origens = [...new Set([...camposCriar, ...camposEditar].filter((c) => c.origem).map((c) => c.origem))];
      const pares = await Promise.all(origens.map(async (o) => [o, await api(`/${o}`)]));
      setOpcoes(Object.fromEntries(pares));
      setErro('');
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }, [rota]);

  useEffect(() => { carregar(); }, [carregar]);

  const campos = form?.id ? camposEditar : camposCriar;

  function abrirNovo() { setErro(''); setForm({ valores: {} }); }
  function abrirEdicao(item) {
    setErro('');
    setForm({ id: item.id, valores: Object.fromEntries(camposEditar.map((c) => [c.name, item[c.name] ?? ''])) });
  }

  async function salvar(e) {
    e.preventDefault();
    const body = {};
    for (const c of campos) {
      const v = form.valores[c.name];
      if (v === '' || v === undefined) { if (!c.opcional) body[c.name] = v; continue; }
      body[c.name] = c.type === 'number' || c.type === 'select' ? Number(v) : v;
    }
    try {
      await api(form.id ? `/${rota}/${form.id}` : `/${rota}`, { method: form.id ? 'PATCH' : 'POST', body });
      setForm(null);
      await carregar();
    } catch (err) {
      setErro(err.message);
    }
  }

  async function excluir(item) {
    if (!window.confirm(`Excluir ${config.singular} #${item.id}?`)) return;
    try {
      await api(`/${rota}/${item.id}`, { method: 'DELETE' });
      await carregar();
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <section>
      <header className="page-head">
        <h1>{config.titulo}</h1>
        <button className="btn primary" onClick={abrirNovo}>Novo(a) {config.singular}</button>
      </header>

      {erro && <p className="alert" role="alert">{erro}</p>}

      {form && (
        <form className="panel" onSubmit={salvar}>
          <h2>{form.id ? `Editar ${config.singular} #${form.id}` : `Novo(a) ${config.singular}`}</h2>
          <div className="fields">
            {campos.map((c) => (
              <label key={c.name}>
                {c.label}
                {c.type === 'select' ? (
                  <select
                    required
                    value={form.valores[c.name] ?? ''}
                    onChange={(e) => setForm({ ...form, valores: { ...form.valores, [c.name]: e.target.value } })}
                  >
                    <option value="">Selecione…</option>
                    {(opcoes[c.origem] || []).map((o) => (
                      <option key={o.id} value={o.id}>{c.rotuloOpcao(o)}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={c.type}
                    step={c.step}
                    required={!c.opcional}
                    value={form.valores[c.name] ?? ''}
                    onChange={(e) => setForm({ ...form, valores: { ...form.valores, [c.name]: e.target.value } })}
                  />
                )}
              </label>
            ))}
          </div>
          <div className="actions">
            <button className="btn primary" type="submit">Salvar</button>
            <button className="btn" type="button" onClick={() => setForm(null)}>Cancelar</button>
          </div>
        </form>
      )}

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              {config.colunas.map((c) => <th key={c.rotulo}>{c.rotulo}</th>)}
              <th />
            </tr>
          </thead>
          <tbody>
            {itens.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                {config.colunas.map((c) => (
                  <td key={c.rotulo}>{c.render ? c.render(item) : item[c.chave]}</td>
                ))}
                <td className="row-actions">
                  <button className="btn small" onClick={() => abrirEdicao(item)}>Editar</button>
                  <button className="btn small danger" onClick={() => excluir(item)}>Excluir</button>
                </td>
              </tr>
            ))}
            {!carregando && itens.length === 0 && (
              <tr><td colSpan={config.colunas.length + 2} className="empty">
                Nenhum registro ainda. Use “Novo(a) {config.singular}” para cadastrar.
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
