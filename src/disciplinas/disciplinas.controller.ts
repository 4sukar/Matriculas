import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { DisciplinasService } from './disciplinas.service';
import { CreateDisciplinaDto } from './dto/create-disciplina.dto';
import { UpdateDisciplinaDto } from './dto/update-disciplina.dto';

@Controller('disciplinas')
export class DisciplinasController {
  constructor(private readonly disciplinas: DisciplinasService) {}

  @Post() create(@Body() dto: CreateDisciplinaDto) { return this.disciplinas.create(dto); }
  @Get() findAll() { return this.disciplinas.findAll(); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.disciplinas.findOne(id); }
  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateDisciplinaDto) {
    return this.disciplinas.update(id, dto);
  }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.disciplinas.remove(id); }
}
