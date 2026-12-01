import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { MatriculasService } from './matriculas.service';
import { CreateMatriculaDto } from './dto/create-matricula.dto';
import { UpdateMatriculaDto } from './dto/update-matricula.dto';

@Controller('matriculas')
export class MatriculasController {
  constructor(private readonly matriculas: MatriculasService) {}

  @Post() create(@Body() dto: CreateMatriculaDto) { return this.matriculas.create(dto); }
  @Get() findAll() { return this.matriculas.findAll(); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.matriculas.findOne(id); }
  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMatriculaDto) {
    return this.matriculas.update(id, dto);
  }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.matriculas.remove(id); }
}
