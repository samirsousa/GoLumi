# GoLumi

Aplicativo web de estudo para concursos públicos. O aluno escolhe o concurso, segue uma trilha montada a partir do edital e faz simulados com as regras da prova real. A mentora é a raposa Lumi.

**[Abrir o app](https://samirsousa.github.io/GoLumi/)**: funciona no computador e no celular, sem cadastro.

![Página de apresentação, com a calculadora de nota de corte](docs/telas/apresentacao.webp)

![Trilha do edital, em forma de cartão-resposta](docs/telas/trilha.webp)

## O problema

Cada concurso tem regras próprias: erro que anula acerto, nota mínima por bloco, matéria com peso maior, eliminação de quem zera uma disciplina. Quem treina só com questões soltas pode acertar bastante e, mesmo assim, ser eliminado. O GoLumi aplica essas regras e mostra onde o aluno perde pontos.

## O que o app faz

- **9 concursos em 4 áreas**, cada um com as matérias, os blocos e as notas mínimas do edital.
- **3.114 questões comentadas**, nos formatos Certo ou Errado e cinco alternativas, em etapas que não repetem questões até o aluno ver todas.
- **Treino de cálculo** com 49 modelos de questão: os números mudam a cada vez, e a resolução acompanha.
- **Correção de 17 provas oficiais**: o caderno abre no site da banca, e o app calcula a nota pelo gabarito definitivo.
- **Simulado completo**, com tempo de prova, que pode ser interrompido e retomado.
- **Relatório do simulado**: nota por bloco, regra que eliminaria o aluno e assuntos com mais pontos a recuperar.
- **Caderno de Erros** com revisão espaçada em 1, 3 e 7 dias.
- **Plano de hoje**, diagnóstico por matéria, treino montado e resumo de véspera.
- **Funciona sem internet** depois do primeiro acesso e pode ser instalado (PWA).

| Questão | Relatório do simulado |
|---|---|
| ![Questão de Certo ou Errado com cronômetro](docs/telas/bateria.webp) | ![Relatório com nota por bloco e motivo da eliminação](docs/telas/relatorio-simulado.webp) |

![Correção de prova oficial, com a nota por bloco e os pontos por matéria](docs/telas/prova-oficial.webp)

<p>
  <img src="docs/telas/celular-trilha.webp" alt="Trilha no celular, tema escuro" width="260">
  <img src="docs/telas/celular-prova.webp" alt="Tela Rumo à Prova no celular, tema claro" width="260">
</p>

## Tecnologias

React 19, TypeScript, Vite, Zustand, React Router e TanStack Query. Publicação pelo GitHub Actions.

## Decisões técnicas

- **Regras de edital como dados.** Blocos, pesos e notas mínimas ficam em [`careers.ts`](studyloom-web/src/data/careers.ts). A correção, em [`exam.ts`](studyloom-web/src/utils/exam.ts), é a mesma para todos os concursos.
- **Questões carregadas por matéria.** Cada matéria e formato é um pacote separado ([`bankLoader.ts`](studyloom-web/src/data/bankLoader.ts)). O pacote inicial caiu de 1.030 kB para cerca de 375 kB.
- **Questões geradas por semente.** O identificador guarda o modelo e a semente, e a mesma questão pode ser refeita no Caderno de Erros ([`generated.ts`](studyloom-web/src/data/generated.ts)).
- **Progresso só no aparelho.** O estado é salvo no `localStorage`, com versão, e o acesso passa por [`persistence.ts`](studyloom-web/src/store/persistence.ts). O backup em arquivo é validado campo a campo antes de ser importado.
- **Service worker próprio**, sem biblioteca: [`sw.js`](studyloom-web/public/sw.js).
- **Interface própria**, sem biblioteca de componentes: a trilha é um cartão-resposta, em que cada etapa é uma bolinha ([`AnswerSheet.tsx`](studyloom-web/src/components/trail/AnswerSheet.tsx)), e a nota aparece sempre com o mínimo do edital ([`ScoreBar.tsx`](studyloom-web/src/components/ui/ScoreBar.tsx)).
- **Aceite dos termos no banco**: o cadastro é recusado sem o aceite da versão em vigor, e as regras têm teste ([`0002_aceites.sql`](studyloom-api/supabase/migrations/0002_aceites.sql)).
- **Acessibilidade**: uso por teclado, foco visível, áreas de toque maiores no celular e respeito à opção de reduzir movimento.

## Situação atual

Em desenvolvimento. Ainda não há login nem servidor: a assinatura Pro é uma simulação, sem cobrança, e as ligas abrem quando houver contas de usuário. O esquema do banco, com regras de acesso por usuário, está em [`studyloom-api`](studyloom-api/).

As questões são originais e foram conferidas em editais publicados e na legislação, mas não passaram pela revisão de um professor.

## Rodar localmente

Requisitos: Git e Node.js 22.12 ou mais novo.

```bash
git clone https://github.com/samirsousa/GoLumi.git
cd GoLumi/studyloom-web
npm ci
npm run dev
```

Abra http://localhost:5173/. No PowerShell, use `npm.cmd` se os scripts estiverem bloqueados. O [guia de avaliação](docs/guia-avaliacao.md) traz um roteiro de testes.

## Autoria

- **[Samir Sousa](https://github.com/samirsousa)**: idealização e direção do produto.
- **[LucasMuniz2005](https://github.com/LucasMuniz2005)**: migração do protótipo para React.

Desenvolvido com apoio de IA (Claude Code), no código e na redação das questões.
