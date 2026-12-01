import { IsInt } from 'class-validator';

export class CreateMatriculaDto {
  @IsInt() alunoId: number;
  @IsInt() turmaId: number;
}
