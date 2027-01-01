# Studyloom: guia de avaliação do front

Obrigado por avaliar o Studyloom. Este guia explica como rodar o projeto, o que testar e o que mudou desde o começo da migração. A ideia é ouvir a sua opinião sobre o front **antes** de começarmos o backend.

## O que é o Studyloom

Uma plataforma web de estudo gamificado para concursos públicos. O aluno escolhe a carreira-alvo, segue uma Trilha do Edital e resolve baterias de questões com cronômetro. A mascote Lumi, uma raposa 3D, comenta o gabarito e tem guarda-roupa. O diferencial que buscamos é o edital no centro (trilha por edital, banca, lei seca, caderno de erros), mais do que a gamificação em si.

O app é React 19 com TypeScript, Vite, Zustand e React Router. Ainda não existe backend: tudo roda no navegador e o progresso fica salvo localmente.

## Como rodar

### Jeito mais fácil: pelo navegador

Abra **https://samirsousa.github.io/GoLumi/** no computador ou no celular. Não precisa instalar nada. No celular, o navegador oferece "Instalar app" (Android) ou "Adicionar à Tela de Início" (iPhone, pelo botão de compartilhar), e o app passa a abrir em tela cheia e até sem internet.

O site é atualizado sozinho a cada mudança na `main`. Se quiser rodar o código na sua máquina, siga os passos abaixo.

### Requisitos

- Git
- Node.js **22.12 ou mais novo** (com npm 10). Confira com `node -v`.

### Passo a passo

```bash
git clone https://github.com/samirsousa/GoLumi.git
cd GoLumi/studyloom-web
npm ci
npm run dev
```

Abra **http://localhost:5173/**.

- `npm ci` instala exatamente as versões do `package-lock.json`, as mesmas que testamos.
- **Windows com PowerShell:** se aparecer erro de "execução de scripts desabilitada", use `npm.cmd ci` e `npm.cmd run dev`, ou rode os comandos no Prompt de Comando (CMD).
- **Rede corporativa:** se o `npm ci` falhar por proxy ou certificado, rode em outra rede. Não é preciso nenhuma configuração especial.

### Versão de produção (para testar o app instalável e offline)

```bash
npm run build
npm run preview
```

Abra **http://localhost:4173/**. Só nessa versão o service worker fica ativo. No `npm run dev` ele fica desligado de propósito.

### Estrutura do repositório

```
studyloom-web/        o app React (é aqui que se roda tudo)
studyloom-prototipo/  o protótipo original em HTML, CSS e JS (só referência)
docs/                 este guia, as telas e a arte original do ícone
CLAUDE.md             convenções técnicas do projeto
```

## Antes de testar, saiba que

- **O progresso fica salvo no seu navegador.** Para começar do zero, use **Perfil > "Apagar meu progresso"** (no fim da página).
- **Na primeira vez aparece a abertura** (splash e três perguntas rápidas). Dá para pular e rever depois em "Rever abertura".
- **Várias coisas ainda são simuladas ou dados de exemplo**, porque dependem do backend:
  - há 3.114 questões originais (697 são a versão em Certo ou Errado de questões de cinco alternativas), conferidas na lei em vigor e montadas a partir de editais publicados (sem revisão de professor), e cada trilha mostra o que ainda não cobre do edital;
  - Ligas e Comunidade ainda não têm participantes: mostram a sua semana e um aviso, e abrem quando houver usuários reais;
  - a assinatura Pro é simulada (nenhuma cobrança) e pode ser cancelada na própria tela;
  - não existe login, e o onboarding pede só um nome.
- **Os sons** só começam depois do primeiro clique (regra dos navegadores). Há um botão "Sons e vibração" na barra lateral e no Perfil.

## Roteiro de testes

Teste em uma janela larga (desktop) e também abaixo de 720 px. No Chrome: F12, depois Ctrl+Shift+M, e escolha um celular. Não precisa seguir à risca; o mais valioso é a sua impressão de uso.

### 1. Abertura (onboarding)
- [ ] O splash laranja aparece e passa sozinho (ou com um clique).
- [ ] Escolha uma área, um concurso dela e uma meta diária, digite seu nome e comece.
- [ ] O banner da Trilha mostra o módulo do concurso escolhido, com as matérias dele, e o painel direito mostra o foco e a meta.
- [ ] "Pular" funciona, e "Rever abertura" (barra lateral ou Perfil) abre de novo com as escolhas marcadas.

### 2. Trilha do Edital (tela inicial)
- [ ] Clique na Lumi: a fala muda.
- [ ] O 4º círculo é o **Baú do Aprovado**: ele dá +50 XP uma vez por dia e depois mostra "volta amanhã".
- [ ] O selo "BATERIA 2X XP" não cobre a legenda de outro círculo.

- [ ] O **Plano de hoje** mostra os erros a revisar, a matéria do dia e, quando liberado, o simulado.
- [ ] Em TJ PB, TRT 4, PC PE e Receita, aparece a contagem de dias até a prova.

### 3. Bateria de questões
- [ ] Responda rápido (com mais da metade do tempo restante): ganha XP em dobro e solta confete.
- [ ] Erre uma questão: o som de erro toca, ela vai para o Caderno de Erros e a bateria continua. Não existem mais vidas.
- [ ] Ao concluir: a tela de resultado mostra XP, ofensiva e aproveitamento. A ofensiva sobe no máximo uma vez por dia.
- [ ] Depois de responder, use "Reportar erro nesta questão". O aviso aparece no Perfil, com o botão "Copiar avisos".
- [ ] Ao fim da etapa 1, toque no botão da etapa 2: as questões são outras. A legenda da Trilha mostra a etapa e o total de questões.
- [ ] Responda de novo uma questão no mesmo dia: a que já deu XP não soma outra vez.
- [ ] Faça a etapa 1 de todas as matérias da trilha: o simulado rápido é liberado.
- [ ] No **Plano de hoje**, abra o treino de cálculo: são 10 contas, e o botão do fim traz outras com números novos.
- [ ] No simulado: 24 questões, um tempo só, dá para trocar a resposta e deixar em branco, e o gabarito só aparece depois da entrega. Nas provas de Certo ou Errado, cada erro anula um acerto.

### 4. Loja da Lumi e Perfil
- [ ] Fantasias épicas: o Dino custa 500 XP, a Toga é o uniforme de Tribunais e o Colete Tático, o das Carreiras Policiais.
- [ ] No Perfil, em "Meu Concurso", troque de concurso: a trilha muda, a Lumi troca de visual e o XP continua.
- [ ] No Perfil: troque a pelagem, a pose e os acessórios (óculos, fones e o combo). A Lumi muda em todas as telas.
- [ ] Os acessórios só existem na pose Padrão: escolher um acessório coloca a Lumi nela.

### 5. Studyloom Pro
- [ ] Antes de assinar, faça o simulado completo grátis em **Rumo à Prova** (existe nos 9 concursos): número de questões, tempo e nota mínima do edital e aviso se você seria eliminado. Recarregue a página no meio: ele continua de onde parou.
- [ ] Em **Rumo à Prova**, abra **Provas oficiais**: o caderno abre no site da banca, você marca as respostas e o app corrige pelo gabarito definitivo. A primeira é grátis. Saia no meio e volte: as marcações e o tempo continuam.
- [ ] A tela Pro mostra o seu concurso e, depois de 6 respostas em uma matéria, a sua matéria mais fraca.
- [ ] Escolha um plano e assine (simulado). Em **Rumo à Prova**, confira a evolução da nota, o treino por matéria e assunto e o resumo de véspera completo. O Perfil mostra o diagnóstico por assunto.
- [ ] "Cancelar assinatura (simulação)" volta tudo ao normal.

### 6. Outras telas
- [ ] **Caderno de Erros:** erre uma questão e veja se ela aparece na lista. Revise e confira a nova data. Os flashcards viram com um clique.
- [ ] **Ligas:** mostra o XP da sua semana e a meta. O XP da semana recomeça na segunda-feira.
- [ ] **Comunidade:** mostra que ainda não há publicações.

### 7. Persistência
- [ ] Recarregue a página (F5): XP, ofensiva, compras, Lumi, tema e som continuam iguais.
- [ ] No Perfil, salve um backup, apague o progresso e recupere pelo arquivo.
- [ ] No Perfil, crie o lembrete diário no seu calendário.
- [ ] "Apagar meu progresso" volta tudo ao início (o tema e o som ficam).

### 8. App instalável e offline (pelo link do site ou pela versão de produção na porta 4173)
- [ ] O ícone da Lumi aparece na aba, e a barra de endereço oferece "Instalar Studyloom".
- [ ] No celular, instale pelo link do site e abra pelo ícone: o app abre em tela cheia.
- [ ] Depois de abrir uma vez, em F12 > Application > Service Workers, marque "Offline" e recarregue: o app continua abrindo.

### 9. Acessibilidade
- [ ] Navegue só com Tab, Enter e Espaço: dá para usar o menu, a Trilha e os botões, e o item em foco fica com contorno laranja.

## O que mais queremos ouvir de você

1. O fluxo faz sentido? Onde você travou ou não entendeu o que fazer?
2. Os textos estão claros? Algum soa exagerado ou promete demais?
3. O visual no celular está bom? Algo pequeno demais, apertado ou cortado?
4. A gamificação (XP, ofensiva, Lumi) ajuda ou atrapalha o estudo?
5. O que você sente falta para usar isso de verdade na sua preparação?
6. Bugs: diga a tela, o que você fez, o que esperava e o que aconteceu (um print ajuda).

## O que mudou desde a Etapa 1

O protótipo original era um único HTML com JavaScript puro. Ele foi migrado para React por etapas, mantendo o visual e corrigindo regras e textos pelo caminho.

| Etapa | O que entrou |
|---|---|
| 0. Verificação | Base React com as telas da Trilha, Bateria, Caderno de Erros, Ligas e Comunidade já migradas; ranking da liga passou a ser calculado. |
| 1. Loja da Lumi | Avatar compartilhado em todo o app, fantasias épicas com regras de desbloqueio (XP, top 3 da liga, Pro), recarga de vidas e congelamento de ofensiva. |
| 2. Perfil | Dados reais do usuário, taxa de acerto real, guarda-roupa (pelagem, pose, épicas) e conquistas. |
| 3. Pro | Tela de planos com assinatura simulada, identidade dourada, textos sem promessas sem comprovação e sem referência a outras marcas; espaços de anúncio "da casa" que somem no Pro; ligas renomeadas por cargo (Técnico, Analista, Auditor, Magistratura). |
| 4. Onboarding | Abertura com carreira-alvo, meta diária em XP e nome; pular e rever abertura. Sem coleta de e-mail (fica para o backend e a LGPD). |
| 5. Sons e efeitos | Sons, confete, chamas e vibração ligados a eventos (acerto com bônus, erro, conclusão, baú, Pro), com botão para desligar e respeito ao "reduzir movimento" do sistema. |
| 6. Persistência | Progresso salvo no navegador, virada de dia (meta diária zera, baú renova, vidas recarregam, ofensiva com congelamento), usuário novo começando do zero e "Apagar meu progresso". |
| 7. Polimento | Acessibilidade (foco visível, teclado, alvos de toque), áreas seguras do iPhone, telas carregadas sob demanda, imagens em WebP (de cerca de 550 KB para 30 KB cada), acessórios da Lumi com imagens próprias e lista de pendências. |
| 8. App instalável | Ícone do app, manifest e service worker próprio (sem dependência externa) para instalar e abrir offline. |
| 9 a 11. Estudo | Questões originais, revisão espaçada, diagnóstico e concursos por área. |
| 12. Pronto para teste | Plano de hoje, contagem regressiva, simulado como na prova, aviso de erro, mais 4 matérias; sem vidas, anúncios e participantes fictícios. |
| 13. Pro que ajuda na prova | 396 questões novas, PRF com 12 matérias, simulado completo com nota mínima do edital, evolução, treino montado, resumo de véspera, backup, lembrete e fontes no próprio site. |
| 14. Todos os concursos | 350 questões novas (248 de cinco alternativas) e simulado completo em 7 dos 9 concursos, com as regras de cada edital. |
| 15. Editais completos | 660 questões novas, 21 matérias novas e simulado completo nos 9 concursos, só com matérias do edital. |
| 16. Matérias em etapas | Cada matéria tem de 28 a 125 questões, divididas em etapas de 6. Ao fim de uma etapa, um botão abre a seguinte. 376 questões novas. |
| 17. Volume e provas oficiais | 1.139 itens novos, treino de cálculo com números que mudam, correção de 17 provas oficiais e questões carregadas por matéria. |


## Próximos passos

- **Depois da sua avaliação**, ajustamos o front e começamos o **backend** (Supabase, com pagamento pelo Asaas), que vai trazer login, banco de questões, ranking real e pagamento.
