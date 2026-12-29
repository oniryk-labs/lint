# @oniryk/lint

Base lint rules recommended by Oniryk Labs for JavaScript and TypeScript projects, with configs for ESLint and Oxlint.

## Installation

With ESLint:

```sh
npm i -D @oniryk/lint @eslint/js eslint typescript-eslint @stylistic/eslint-plugin
```

With Oxlint:

```sh
npm i -D @oniryk/lint oxlint @stylistic/eslint-plugin
```

## Automated setup

```sh
npx @oniryk/lint setup [--eslint | --oxlint] [--pm npm|pnpm|yarn|bun] [--cwd <dir>]
```

Installs `@oniryk/lint` and the chosen linter's dependencies into the project and generates `eslint.config.js` or `oxlint.config.ts`. Detects the package manager from the lockfile and does not overwrite an existing config.

## ESLint

```js
// eslint.config.js
import oniryk from '@oniryk/lint/eslint'

export default [
  { ignores: ['node_modules/**', 'dist/**'] },
  ...oniryk,
]
```

The default export is an array with the `javascript` and `typescript` configs; both are also named exports if you only want one of them.

Both configs already include the `recommended` rules from `@eslint/js` (`js/recommended`). In TypeScript files, the `eslintRecommended` adjustments from `typescript-eslint` are applied on top of them so JavaScript-only rules such as `no-undef` are turned off.

In TypeScript files, `no-unused-vars` is applied through `@typescript-eslint/no-unused-vars` with the same options, because the base ESLint rule does not handle type-only usages well.

## Oxlint

```ts
// oxlint.config.ts
import { defineConfig } from 'oxlint'
import oniryk from '@oniryk/lint/oxlint'

export default defineConfig({
  extends: [oniryk],
})
```

`.oxlintrc.json` does not accept packages in `extends`; to consume the shared config you need to use `oxlint.config.ts`. The `stylistic/*` rules are loaded via `jsPlugins` from `@stylistic/eslint-plugin`.

## TypeScript 7

- **Oxlint:** works out of the box, does not depend on the `typescript` package.
- **ESLint:** uses the same `typescript` config, but `typescript-eslint` still requires the TypeScript 6 API. Until its peer range includes TS 7, install the aliases:

```sh
npm i -D typescript@npm:@typescript/typescript6@^6.0.2 @typescript/native@npm:typescript@^7
```
