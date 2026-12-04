# Degrão — escola independente de cursos

Plataforma de cursos online com landing page pública, área de alunos, estúdio de instrutores e painel administrativo. O projeto é uma demonstração pública: use apenas dados fictícios e não cadastre informações pessoais ou acadêmicas reais.

## Contas demonstrativas

| Perfil | E-mail | Senha |
| --- | --- | --- |
| Aluno — Beatriz Nascimento | `aluna@degrao.local` | `grao-aluno-26` |
| Instrutora — Ana Carvalho | `ana@degrao.local` | `grao-instrutor-26` |
| Administradora — Luiza Matos | `luiza@degrao.local` | `grao-admin-26` |

Essas credenciais ficam públicas para a apresentação da plataforma. O banco publicado deve conter somente dados de demonstração.

## Recursos

- Landing page, catálogo, login por perfil e painéis de aluno, instrutor e administrador.
- Cadastro administrativo de alunos, com senha inicial e matrícula opcional em um curso.
- Oito percursos demonstrativos, cada um com quatro aulas e um player incorporado do YouTube por aula.
- Progresso, avaliações, certificados, busca, filtros e indicadores administrativos.
- Logo oficial em PNG com transparência e identidade visual Degrão.

## Arquitetura

- `app/`: interface responsiva em HTML, CSS e JavaScript.
- `netlify/functions/api.mjs`: proxy da API no mesmo domínio do site, para preservar a sessão por cookie.
- `worker/index.js`: API em Cloudflare Workers.
- `drizzle/`: schema e migrações para o único banco relacional do projeto, Cloudflare D1.
- `netlify.toml`: build, cache de assets e cabeçalhos de segurança. A diretiva `script-src 'self'` mantém os scripts do app no mesmo domínio e bloqueia o script inline da insignia Powered by Netlify.
- `wrangler.toml`: Worker, binding D1, origem autorizada e limite de tentativas de login.

## Build local

Requer Node.js 20 ou superior. O build gera os arquivos publicados em `dist/public` e uma cópia do Worker em `dist/worker`.

```sh
npm run build
```

## Banco e operação

Há apenas um banco necessário: `degrao-prod`. As migrações em `drizzle/` criam as tabelas; na primeira chamada da API, a aplicação inclui os cursos e os dados demonstrativos.

O Worker usa o binding `DB`, restringe gravações à origem pública da Degrão e limita tentativas de login. A função do Netlify encaminha `/api/*` ao Worker sem expor cookies de sessão a um domínio de terceiros.

## Critério do certificado

O certificado é emitido após a conclusão de todas as aulas obrigatórias e aprovação em cada avaliação obrigatória com pelo menos 70%. Matrículas, progresso, tentativas, sessões e certificados ficam no D1.

**Desenvolvido por LMX Soluções Digitais/Segundo Almeida.**
