import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTurmaDto } from './dto/create-turma.dto';
import { UpdateTurmaDto } from './dto/update-turma.dto';

@Injectable()
export class TurmasService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTurmaDto) {
    await this.garantirDisciplina(dto.disciplinaId);
    return this.prisma.turma.create({ data: dto });
  }

  findAll() {
    return this.prisma.turma.findMany({
      include: { disciplina: true, _count: { select: { matriculas: true } } },
      orderBy: [{ ano: 'desc' }, { nome: 'asc' }],
    });
  }

  async findOne(id: number) {
    const turma = await this.prisma.turma.findUnique({
      where: { id },
      include: { disciplina: true, matriculas: { include: { aluno: true } } },
    });
    if (!turma) throw new NotFoundException(`Turma ${id} não encontrada`);
    return turma;
  }

  async update(id: number, dto: UpdateTurmaDto) {
    const turma = await this.findOne(id);
    if (dto.disciplinaId) await this.garantirDisciplina(dto.disciplinaId);
    // Regra de negócio: não reduzir as vagas abaixo do número de alunos já matriculados
    if (dto.vagas !== undefined && dto.vagas < turma.matriculas.length) {
      throw new BadRequestException(
        `A turma já tem ${turma.matriculas.length} alunos matriculados; vagas não pode ser menor`,
      );
    }
    return this.prisma.turma.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.turma.delete({ where: { id } }); // matrículas saem em cascata
  }

  private async garantirDisciplina(id: number) {
    const d = await this.prisma.disciplina.findUnique({ where: { id } });
    if (!d) throw new BadRequestException('Disciplina informada não existe');
  }
}
