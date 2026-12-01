import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateAlunoDto {
  @IsString() @MinLength(3) nome: string;
  @IsEmail() email: string;
}
