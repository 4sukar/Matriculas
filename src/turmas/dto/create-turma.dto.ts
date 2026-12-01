import { IsInt, IsString, Max, Min, MinLength } from 'class-validator';

export class CreateTurmaDto {
  @IsString() @MinLength(1) nome: string;
  @IsInt() @Min(2000) @Max(2100) ano: number;
  @IsInt() @Min(1) vagas: number;
  @IsInt() disciplinaId: number;
}
