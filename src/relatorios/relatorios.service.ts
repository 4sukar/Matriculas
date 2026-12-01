import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

type Notas = { nota1: number | null; nota2: number | null };

function calcular({ nota1, nota2 }: Notas) {
  if (nota1 === null || nota2 === null) return { media: null, situacao: 'EM_ANDAMENTO' };
  const media = Number(((nota1 + nota2) / 2).toFixed(2));
  return { media, situacao: media >= 6 ? 'APROVADO' : 'REPROVADO' };
}

@Injectable()
export class RelatoriosService {
  constructor(private prisma: PrismaService) {}

  /** Boletim: Aluno + Matricula + Turma + Disciplina (4 tabelas). */
  async boletim(alunoId: number) {
    const aluno = await this.prisma.aluno.findUnique({
      where: { id: alunoId },
      include: {
        matriculas: { include: { turma: { include: { disciplina: true } } } },
      },
    });
    if (!aluno) throw new NotFoundException(`Aluno ${alunoId} não encontrado`);

    return {
      aluno: { id: aluno.id, nome: aluno.nome, email: aluno.email },
      disciplinas: aluno.matriculas.map((m) => ({
        matriculaId: m.id,
        disciplina: m.turma.disciplina.nome,
        cargaHoraria: m.turma.disciplina.cargaHoraria,
        turma: m.turma.nome,
        ano: m.turma.ano,
        nota1: m.nota1,
        nota2: m.nota2,
        ...calcular(m),
      })),
    };
  }

  /** Visão das turmas: Turma + Disciplina + Matricula + Aluno (4 tabelas). */
  async turmas() {
    const turmas = await this.prisma.turma.findMany({
      include: {
        disciplina: true,
        matriculas: { include: { aluno: { select: { id: true, nome: true, email: true } } } },
      },
      orderBy: [{ ano: 'desc' }, { nome: 'asc' }],
    });

    return turmas.map((t) => {
      const medias = t.matriculas
        .map((m) => calcular(m).media)
        .filter((x): x is number => x !== null);
      return {
        id: t.id,
        turma: t.nome,
        ano: t.ano,
        disciplina: t.disciplina.nome,
        vagas: t.vagas,
        vagasOcupadas: t.matriculas.length,
        vagasLivres: t.vagas - t.matriculas.length,
        mediaDaTurma: medias.length
          ? Number((medias.reduce((a, b) => a + b, 0) / medias.length).toFixed(2))
          : null,
        alunos: t.matriculas.map((m) => ({ ...m.aluno, nota1: m.nota1, nota2: m.nota2 })),
      };
    });
  }
}
