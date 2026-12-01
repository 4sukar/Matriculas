import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMatriculaDto } from './dto/create-matricula.dto';
import { UpdateMatriculaDto } from './dto/update-matricula.dto';

@Injectable()
export class MatriculasService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateMatriculaDto) {
    const aluno = await this.prisma.aluno.findUnique({ where: { id: dto.alunoId } });
    if (!aluno) throw new BadRequestException('Aluno informado não existe');

    const turma = await this.prisma.turma.findUnique({
      where: { id: dto.turmaId },
      include: { _count: { select: { matriculas: true } } },
    });
    if (!turma) throw new BadRequestException('Turma informada não existe');

    // Regra de negócio 1: turma lotada
    if (turma._count.matriculas >= turma.vagas) {
      throw new ConflictException('Turma lotada: não há vagas disponíveis');
    }

    // Regra de negócio 2: aluno não pode se matricular duas vezes na mesma turma
    const jaMatriculado = await this.prisma.matricula.findUnique({
      where: { alunoId_turmaId: { alunoId: dto.alunoId, turmaId: dto.turmaId } },
    });
    if (jaMatriculado) throw new ConflictException('Aluno já matriculado nesta turma');

    return this.prisma.matricula.create({
      data: dto,
      include: { aluno: true, turma: { include: { disciplina: true } } },
    });
  }

  findAll() {
    return this.prisma.matricula.findMany({
      include: { aluno: true, turma: { include: { disciplina: true } } },
      orderBy: { data: 'desc' },
    });
  }

  async findOne(id: number) {
    const matricula = await this.prisma.matricula.findUnique({
      where: { id },
      include: { aluno: true, turma: { include: { disciplina: true } } },
    });
    if (!matricula) throw new NotFoundException(`Matrícula ${id} não encontrada`);
    return matricula;
  }

  async update(id: number, dto: UpdateMatriculaDto) {
    await this.findOne(id);
    return this.prisma.matricula.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.matricula.delete({ where: { id } });
  }
}
