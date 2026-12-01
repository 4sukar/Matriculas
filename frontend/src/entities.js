// Configuração de cada tela de CRUD. Tipos de campo: text, email, number, select.
export const entities = {
  alunos: {
    titulo: 'Alunos',
    singular: 'aluno',
    colunas: [
      { chave: 'nome', rotulo: 'Nome' },
      { chave: 'email', rotulo: 'E-mail' },
    ],
    campos: [
      { name: 'nome', label: 'Nome completo', type: 'text' },
      { name: 'email', label: 'E-mail', type: 'email' },
    ],
  },
  disciplinas: {
    titulo: 'Disciplinas',
    singular: 'disciplina',
    colunas: [
      { chave: 'nome', rotulo: 'Disciplina' },
      { chave: 'cargaHoraria', rotulo: 'Carga horária (h)' },
    ],
    campos: [
      { name: 'nome', label: 'Nome', type: 'text' },
      { name: 'cargaHoraria', label: 'Carga horária (horas)', type: 'number' },
    ],
  },
  turmas: {
    titulo: 'Turmas',
    singular: 'turma',
    colunas: [
      { chave: 'nome', rotulo: 'Turma' },
      { chave: 'ano', rotulo: 'Ano' },
      { rotulo: 'Disciplina', render: (t) => t.disciplina?.nome },
      { rotulo: 'Vagas', render: (t) => `${t._count?.matriculas ?? 0} / ${t.vagas}` },
    ],
    campos: [
      { name: 'nome', label: 'Nome da turma (ex.: 3A)', type: 'text' },
      { name: 'ano', label: 'Ano letivo', type: 'number' },
      { name: 'vagas', label: 'Vagas', type: 'number' },
      { name: 'disciplinaId', label: 'Disciplina', type: 'select', origem: 'disciplinas', rotuloOpcao: (d) => d.nome },
    ],
  },
  matriculas: {
    titulo: 'Matrículas',
    singular: 'matrícula',
    colunas: [
      { rotulo: 'Aluno', render: (m) => m.aluno?.nome },
      { rotulo: 'Turma', render: (m) => `${m.turma?.nome} · ${m.turma?.disciplina?.nome}` },
      { rotulo: 'Nota 1', render: (m) => m.nota1 ?? '—' },
      { rotulo: 'Nota 2', render: (m) => m.nota2 ?? '—' },
    ],
    // Ao matricular escolhe-se aluno e turma; depois só as notas são editáveis
    camposCriar: [
      { name: 'alunoId', label: 'Aluno', type: 'select', origem: 'alunos', rotuloOpcao: (a) => a.nome },
      { name: 'turmaId', label: 'Turma', type: 'select', origem: 'turmas', rotuloOpcao: (t) => `${t.nome} · ${t.disciplina?.nome} (${t.ano})` },
    ],
    camposEditar: [
      { name: 'nota1', label: 'Nota 1 (0 a 10)', type: 'number', step: '0.1', opcional: true },
      { name: 'nota2', label: 'Nota 2 (0 a 10)', type: 'number', step: '0.1', opcional: true },
    ],
  },
};
