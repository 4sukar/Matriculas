import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { RelatoriosService } from './relatorios.service';

@Controller('relatorios')
export class RelatoriosController {
  constructor(private relatorios: RelatoriosService) {}

  @Get('boletim/:alunoId')
  boletim(@Param('alunoId', ParseIntPipe) alunoId: number) {
    return this.relatorios.boletim(alunoId);
  }

  @Get('turmas')
  turmas() {
    return this.relatorios.turmas();
  }
}
