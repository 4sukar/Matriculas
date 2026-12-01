import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDisciplinaDto } from './dto/create-disciplina.dto';
import { UpdateDisciplinaDto } from './dto/update-disciplina.dto';

@Injectable()
export class DisciplinasService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateDisciplinaDto) {
    await this.garantirNomeLivre(dto.nome);
    return this.prisma.disciplina.create({ data: dto });
  }

  findAll() {
    return this.prisma.disciplina.findMany({ orderBy: { nome: 'asc' } });
  }

  async findOne(id: number) {
    const disciplina = await this.prisma.disciplina.findUnique({
      where: { id },
      include: { turmas: true },
    });
    if (!disciplina) throw new NotFoundException(`Disciplina ${id} não encontrada`);
    return disciplina;
  }

  async update(id: number, dto: UpdateDisciplinaDto) {
    await this.findOne(id);
    if (dto.nome) await this.garantirNomeLivre(dto.nome, id);
    return this.prisma.disciplina.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    const disciplina = await this.findOne(id);
    if (disciplina.turmas.length > 0) {
      throw new ConflictException('Disciplina possui turmas e não pode ser excluída');
    }
    return this.prisma.disciplina.delete({ where: { id } });
  }

  private async garantirNomeLivre(nome: string, ignorarId?: number) {
    const existe = await this.prisma.disciplina.findUnique({ where: { nome } });
    if (existe && existe.id !== ignorarId) {
      throw new ConflictException('Já existe uma disciplina com esse nome');
    }
  }
}
