# GoLumi

App web de estudo para concursos públicos: trilha por edital, baterias de questões e simulados com as regras da prova.

## Como trabalhar

- Responda em português do Brasil, com tom direto e sem emojis. A interface também não usa emojis: ícones ficam em `components/ui/Icon.tsx`.
- Pergunte antes de instalar dependência ou de mudar `vite.config.ts`, `tsconfig*.json` e `eslint.config.js`.
- Não altere `studyloom-prototipo/`, que é só referência.
- Commits em português, no formato `tipo: descrição`. Push só quando pedirem.

## Comandos (em `studyloom-web`)

- `npm run dev`: desenvolvimento
- `npm run build`: tipos e build
- `npm run lint`: lint

## Pastas de `studyloom-web/src`

- `data/`: conteúdo tipado. `careers.ts` traz os concursos e as regras de prova; `bank/`, as questões por matéria.
- `store/`: estado global com Zustand. Só `persistence.ts` acessa o `localStorage`.
- `utils/`: regras sem interface, como correção (`exam.ts`), diagnóstico e revisão espaçada.
- `hooks/`, `components/` e `pages/`: interface. Uma página por rota.
- `services/`: dados de outros usuários, vazio até existir servidor.

## Convenções

- Um componente por arquivo, em PascalCase. Tipos com `import type`.
- Imagens sempre por `asset('/assets/...')`, porque o site publicado fica em uma subpasta.
- Elemento clicável que não é botão usa `pressable()`, de `utils/a11y.ts`.
- Sons, partículas e vibração só por `useFeedback()`.
- Telas novas entram com `React.lazy`. Mudança no formato do estado salvo exige subir a versão e migrar.

## Conteúdo

- Questões originais, sem atribuir a prova ou banca, com a regra conferida no texto oficial.
- O `id` de uma questão nunca muda, porque o progresso é salvo por ele.
- Nada antes da resposta pode entregar o gabarito.
- Não prometer aprovação nem resultado.

## Pronto quando

Build e lint passam, e o fluxo foi testado no navegador em desktop e abaixo de 720 px.
