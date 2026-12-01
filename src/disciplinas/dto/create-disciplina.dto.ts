import { IsInt, IsString, Min, MinLength } from 'class-validator';

export class CreateDisciplinaDto {
  @IsString() @MinLength(2) nome: string;
  @IsInt() @Min(1) cargaHoraria: number;
}
