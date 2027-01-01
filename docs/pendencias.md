# Pendências do Studyloom

Lista do que ainda falta antes de um lançamento. As decisões e o histórico das etapas estão no `CLAUDE.md`.

## Imagens a criar ou refazer (dono do projeto)

- **Toga (`lumi-judge`)**: regenerar. O livro diz "LEI E JUSTICA", sem cedilha.
- **Colete (`lumi-auditor`)**: regenerar. A imagem traz escrito "AUDITOR", mas hoje é o uniforme das Carreiras Policiais.
- **Fiscais e INSS**: criar uma fantasia própria para cada área. Por enquanto usam os óculos e os fones.
- **Dinossauro (`lumi-dino`)**: regenerar. A imagem tem o texto "Magic Studies", em inglês.
- **Lumi com acessórios**: as 3 imagens (óculos, fones e os dois) já estão no app, só na pose Padrão. Opcional: versões nas poses Coach e Celebração. Os fones têm um texto minúsculo nas conchas; se aparecer numa tela grande, pedir uma versão sem nada escrito.
- **Especificação para novas imagens**: 1024 x 1024, quadrada, mesmo estilo 3D e enquadramento da `lumi-hero`, fundo claro, sem texto na imagem. No app elas são convertidas para WebP de 768 px.
- **Ícone do app**: recortado da arte em `docs/brand/icone-lumi-original.jpg` (cabeça com capelo, sem o texto). Confirmar os direitos de uso comercial da arte antes do lançamento.

## Conteúdo

- **Questões**: as 1.599 atuais são originais, com base legal conferida no texto oficial em 31/12/2026 sempre que o item cita lei. Português, Inglês, Raciocínio, Física, Informática, Dados, Economia, Gestão e a doutrina vêm de conhecimento consolidado, sem fonte oficial anexada. As definições centrais de Auditoria e Contabilidade foram conferidas nas normas do CFC, menos amostragem, confirmação externa, procedimentos analíticos e auditoria interna (NBC TA 530, 505, 520 e NBC TI 01), que não puderam ser baixadas. Não haverá revisão de professor: o critério é edital publicado e texto oficial (planilha de conferência em `docs/revisao-questoes.csv`). Não criar questão sobre jornada semanal nem descanso semanal sem reler a EC 141/2026.
- **Matérias que faltam**: cada concurso lista em `src/data/careers.ts` (campo `missing`) o que o edital cobra e a trilha ainda não cobre. O aluno vê essa lista na Trilha.
- **Situação dos concursos**: datas e editais conferidos em 31/12/2026 (`OUTLOOK_DATE`). Atualizar antes de cada publicação, porque TJ PB (24/01), TRT 4 (31/01), PC PE (07/03) e Receita (21/03/2027) vencem logo. As matérias vêm dos editais oficiais. Já a situação "sem edital" de PF, PRF, INSS e SEFAZ DF veio de portais de cursos: confirmar no Diário Oficial.
- **Conteúdo fixo**: as pegadinhas e os flashcards do Caderno de Erros são fixos.

- **Simulado completo**: existe nos 9 concursos, com as matérias do edital, sem trocas. No segundo simulado, o aluno ainda vê questões repetidas em INSS (12%), SEFAZ DF (11%), TJ PB e PF Administrativo (2%); nos outros, nenhuma. A partir do terceiro, a repetição cresce em todos. Para outro concurso, conferir no edital os blocos, as notas mínimas e a duração, ter questões para preencher tudo e acrescentar `fullExam` em `careers.ts`.
- **SEFAZ DF sem cobertura**: as leis distritais dos impostos (ICMS, ISS, IPTU, IPVA, ITCD e ITBI do DF) não foram obtidas em fonte oficial. A parte de Legislação do DF usa a Lei Orgânica e as leis nacionais que valem no DF. É a maior lacuna de conteúdo hoje.
- **PRF sem cobertura**: resoluções do Contran, Língua Estrangeira, redação e parte das leis especiais.

## Simulado no MVP (depende do backend)

- Login e conta (o onboarding pede só o nome). O banco já está escrito em `studyloom-api/supabase/migrations/0001_inicial.sql`, com regras de acesso testadas em `studyloom-api/tests/rls.sql`. Falta criar o projeto no Supabase, aprovar a dependência `@supabase/supabase-js` e ligar as telas. Até lá, o Perfil tem backup em arquivo.
- Pagamento do Pro (Pix e cartão, pelo Asaas). A assinatura hoje é simulada e sem cobrança.
- Ligas e Comunidade: as telas leem de `src/services/social.ts`, que hoje devolve listas vazias. Falta a versão do Supabase, com XP semanal calculado no servidor, denúncia e bloqueio de usuários e consentimento para aparecer no ranking.
- Avisos de erro em questões: hoje ficam no aparelho e são copiados à mão no Perfil. Falta o envio ao servidor.
- Lembrete de estudo por notificação: depende do servidor e da permissão do aluno. Enquanto isso, o Perfil cria o lembrete no calendário do aluno.
- Limites do grátis (um simulado completo no total, um rápido por dia): valem só no navegador. Precisam ser validados no servidor antes da cobrança.
- Política de privacidade: rascunho em `docs/politica-de-privacidade.md`. Preencher os dados da empresa e passar por um advogado antes de publicar.

## Testes pendentes

- Sons e vibração da Etapa 5 (o dono do projeto testa em casa): som no desktop, vibração no Android e o primeiro som no iPhone.
- Instalação do PWA no Chrome e no celular (Etapa 8), agora possível pelo link do GitHub Pages (https://samirsousa.github.io/GoLumi/).

## Revisões futuras

- Tela inicial (splash e onboarding): aprovada como versão provisória. Revisitar visual e fluxo.

## Segurança, ao publicar

- Configurar no servidor de hospedagem os cabeçalhos de segurança: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` e `Permissions-Policy`. Não foram postos no `index.html` porque a CSP por meta quebra o servidor de desenvolvimento do Vite.
- Servir só por HTTPS (o service worker exige HTTPS fora do localhost). O GitHub Pages já serve por HTTPS, mas não permite configurar os cabeçalhos de segurança acima; para o lançamento, avaliar uma hospedagem que permita.
- O `localStorage` guarda só progresso e preferências (nome de exibição incluso). Nenhum dado sensível deve ir para lá; com o backend, o token de sessão não deve ficar no `localStorage`.
