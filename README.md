# @oniryk/lint

Regras de lint compartilhadas para JavaScript e TypeScript, com configs para ESLint e Oxlint.

## Instalação

Com ESLint:

```sh
npm i -D @oniryk/lint eslint typescript-eslint @stylistic/eslint-plugin
```

Com Oxlint:

```sh
npm i -D @oniryk/lint oxlint @stylistic/eslint-plugin
```

## ESLint

```js
// eslint.config.js
import oniryk from '@oniryk/lint/eslint'

export default [
  { ignores: ['node_modules/**', 'dist/**'] },
  ...oniryk,
]
```

O default export é um array com as configs `javascript` e `typescript`; ambas também são exports nomeados, se quiser usar só uma.

Em arquivos TypeScript, `no-unused-vars` é aplicado via `@typescript-eslint/no-unused-vars` com as mesmas opções, porque a regra base do ESLint não lida bem com usos só de tipo.

## Oxlint

```ts
// oxlint.config.ts
import { defineConfig } from 'oxlint'
import oniryk from '@oniryk/lint/oxlint'

export default defineConfig({
  extends: [oniryk],
})
```

O `.oxlintrc.json` não aceita pacotes em `extends`; para consumir a config compartilhada é preciso usar `oxlint.config.ts`. As regras `stylistic/*` são carregadas via `jsPlugins` do `@stylistic/eslint-plugin`.

## TypeScript 7

- **Oxlint:** funciona direto, não depende do pacote `typescript`.
- **ESLint:** usa a mesma config `typescript`, mas o `typescript-eslint` ainda exige a API do TypeScript 6. Enquanto o peer range dele não incluir TS 7, instale os aliases:

```sh
npm i -D typescript@npm:@typescript/typescript6@^6.0.2 @typescript/native@npm:typescript@^7
```

## Regras

A fonte única é `src/rules.js`, exportada também pelo entry point principal:

```js
import rules from '@oniryk/lint'
```
