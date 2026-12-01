import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { UpdateAlunoDto } from './dto/update-aluno.dto';

@Injectable()
export class AlunosService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateAlunoDto) {
    await this.garantirEmailLivre(dto.email);
    return this.prisma.aluno.create({ data: dto });
  }

  findAll() {
    return this.prisma.aluno.findMany({ orderBy: { nome: 'asc' } });
  }

  async findOne(id: number) {
    const aluno = await this.prisma.aluno.findUnique({
      where: { id },
      include: { matriculas: { include: { turma: { include: { disciplina: true } } } } },
    });
    if (!aluno) throw new NotFoundException(`Aluno ${id} não encontrado`);
    return aluno;
  }

  async update(id: number, dto: UpdateAlunoDto) {
    await this.findOne(id);
    if (dto.email) await this.garantirEmailLivre(dto.email, id);
    return this.prisma.aluno.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.aluno.delete({ where: { id } }); // matrículas saem em cascata
  }

  private async garantirEmailLivre(email: string, ignorarId?: number) {
    const existe = await this.prisma.aluno.findUnique({ where: { email } });
    if (existe && existe.id !== ignorarId) {
      throw new ConflictException('Já existe um aluno com esse e-mail');
    }
  }
}
