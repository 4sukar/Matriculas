import { IsNumber, IsOptional, Max, Min } from 'class-validator';

/** Só as notas podem ser alteradas; aluno/turma de uma matrícula não mudam. */
export class UpdateMatriculaDto {
  @IsOptional() @IsNumber() @Min(0) @Max(10) nota1?: number;
  @IsOptional() @IsNumber() @Min(0) @Max(10) nota2?: number;
}
