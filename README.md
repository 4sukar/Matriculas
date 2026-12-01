# Backend Matrícula Escolar

> Sistema de matrícula escolar desenvolvido para a disciplina de Backend do IFRS - Campus Rio Grande.
> Permite gerenciar alunos, disciplinas, turmas e matrículas (com notas), usando NestJS, Prisma ORM e PostgreSQL (Neon).

## Tecnologias utilizadas
- Node.js, NestJS, Prisma ORM 7.10.0, PostgreSQL (Neon)
- JWT (@nestjs/jwt), Bcrypt, class-validator

## Pré-requisitos
Node.js 20+, npm, Git e conta no Neon.

## Instalação
```bash
git clone https://github.com/usuario/repositorio.git
cd repositorio
npm install
```

## Variáveis de ambiente
Crie um `.env` (modelo em `.env.example`):
```env
DATABASE_URL="postgresql://usuario:senha@host/database?sslmode=require"
JWT_SECRET="uma_chave_super_secreta"
PORT=3000
```

## Migrações
```bash
npx prisma migrate dev --name init
npx prisma generate
```

## Executando
```bash
npm run start:dev
```
A API fica em `http://localhost:3000`.

## Modelagem
- **Usuario** (autenticação)
- **Aluno** 1:N **Matricula**
- **Turma** 1:N **Matricula**  → Aluno N:N Turma, via Matricula (que guarda nota1 e nota2)
- **Disciplina** 1:N **Turma**

```
Disciplina 1──N Turma N──N Aluno
                  └── Matricula (nota1, nota2) ──┘
```

## Estrutura do projeto
```
frontend/     (React + Vite, bônus)
src/
├── auth/         (module, controller, service, guard, decorator, dto)
├── prisma/       (module, service)
├── alunos/       (module, controller, service, dto)
├── disciplinas/  (module, controller, service, dto)
├── turmas/       (module, controller, service, dto)
├── matriculas/   (module, controller, service, dto)
├── relatorios/   (module, controller, service)
├── common/       (filtro de erros do Prisma)
├── app.module.ts
└── main.ts
prisma/
├── schema.prisma
└── migrations/
prisma.config.ts
```

## Autenticação
Fluxo: registrar → logar → receber o token → enviar `Authorization: Bearer SEU_TOKEN`.
O `AuthGuard` é global (APP_GUARD); apenas rotas com `@Public()` ficam abertas.

## Regras de negócio
- Não é possível matricular um aluno em turma **lotada** (409).
- Não é possível matricular o mesmo aluno **duas vezes** na mesma turma (409).
- Notas devem estar entre **0 e 10** (400).
- Não é possível **reduzir as vagas** de uma turma abaixo do número de matriculados (400).
- Não é possível excluir uma disciplina que possui turmas (409).
- E-mail de aluno e nome de disciplina são únicos (409).
- Situação no boletim: média ≥ 6 = APROVADO; < 6 = REPROVADO; sem as duas notas = EM_ANDAMENTO.

## Rotas da API
| Método | Rota | Descrição | Pública? |
|---|---|---|---|
| POST | /auth/register | Cadastro de usuário | Sim |
| POST | /auth/login | Login (retorna JWT) | Sim |
| GET/POST | /alunos | Lista / cria aluno | Não |
| GET/PATCH/DELETE | /alunos/:id | Busca / atualiza / remove aluno | Não |
| GET/POST | /disciplinas | Lista / cria disciplina | Não |
| GET/PATCH/DELETE | /disciplinas/:id | Busca / atualiza / remove disciplina | Não |
| GET/POST | /turmas | Lista / cria turma | Não |
| GET/PATCH/DELETE | /turmas/:id | Busca / atualiza / remove turma | Não |
| GET/POST | /matriculas | Lista / matricula aluno em turma | Não |
| GET/PATCH/DELETE | /matriculas/:id | Busca / lança notas / cancela matrícula | Não |
| GET | /relatorios/boletim/:alunoId | Boletim do aluno | Não |
| GET | /relatorios/turmas | Turmas com alunos, vagas e média | Não |

### Exemplos de corpo
```json
POST /disciplinas  { "nome": "Backend", "cargaHoraria": 80 }
POST /turmas       { "nome": "3A", "ano": 2026, "vagas": 30, "disciplinaId": 1 }
POST /alunos       { "nome": "Maria Silva", "email": "maria@email.com" }
POST /matriculas   { "alunoId": 1, "turmaId": 1 }
PATCH /matriculas/1 { "nota1": 8.5, "nota2": 7 }
```

## Consultas avançadas (3+ tabelas)
- `GET /relatorios/boletim/:alunoId` → Aluno + Matrícula + Turma + Disciplina.
- `GET /relatorios/turmas` → Turma + Disciplina + Matrícula + Aluno, com vagas livres e média da turma.

## Frontend (bônus)
Pasta `frontend/` (React + Vite). Telas: login/cadastro, logout, CRUD de alunos, disciplinas, turmas e matrículas (com lançamento de notas) e boletim por aluno.
```bash
cd frontend
cp .env.example .env     # VITE_API_URL=http://localhost:3000
npm install
npm run dev              # http://localhost:5173
```
O backend precisa estar rodando (o CORS já está habilitado no `main.ts`). O token JWT fica no `localStorage`; se expirar (1h), o frontend volta para a tela de login.

## Testando a API
Insomnia, Postman ou Thunder Client (VSCode).

## Integrantes
- Jhuan Pablo Rodrigues Ávila

## Licença
Projeto desenvolvido exclusivamente para fins acadêmicos na disciplina de Backend do IFRS.
