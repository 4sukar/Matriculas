import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { TurmasService } from './turmas.service';
import { CreateTurmaDto } from './dto/create-turma.dto';
import { UpdateTurmaDto } from './dto/update-turma.dto';

@Controller('turmas')
export class TurmasController {
  constructor(private readonly turmas: TurmasService) {}

  @Post() create(@Body() dto: CreateTurmaDto) { return this.turmas.create(dto); }
  @Get() findAll() { return this.turmas.findAll(); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.turmas.findOne(id); }
  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTurmaDto) {
    return this.turmas.update(id, dto);
  }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.turmas.remove(id); }
}
