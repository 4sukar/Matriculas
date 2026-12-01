import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { AlunosService } from './alunos.service';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { UpdateAlunoDto } from './dto/update-aluno.dto';

@Controller('alunos')
export class AlunosController {
  constructor(private readonly alunos: AlunosService) {}

  @Post() create(@Body() dto: CreateAlunoDto) { return this.alunos.create(dto); }
  @Get() findAll() { return this.alunos.findAll(); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.alunos.findOne(id); }
  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateAlunoDto) {
    return this.alunos.update(id, dto);
  }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.alunos.remove(id); }
}
