# AGENTS.md

Guide for agents working on this repository.

## Naming

- Files use `snake_case`: `brace_style.ts`, `no_nested_ternary.ts`, `padding_line_between_statements.ts`.
- Exported identifiers use `camelCase`: `braceStyle`, `noNestedTernary`, `paddingLineBetweenStatements`.
- Rule keys keep the ESLint rule name, including plugin prefixes: `'stylistic/brace-style'`, `'no-nested-ternary'`.

## Rules implementation

Each lint rule lives in its own file under `src/rules/`, named after the rule in `snake_case`, exporting a single `Linter.RuleEntry`:

```ts
// src/rules/curly.ts
import type { Linter } from 'eslint'

export const curly: Linter.RuleEntry = 'error'
```

`src/rules/index.ts` imports every rule and builds the exported record, so the rule keys live in one place:

```ts
export const rules: Linter.RulesRecord = {
  curly,
  'no-nested-ternary': noNestedTernary,
}
```

To add a rule:

1. Create `src/rules/<rule_name>.ts` exporting a `camelCase` `Linter.RuleEntry`.
2. Import it in `src/rules/index.ts` and add the entry with the ESLint rule key.
3. Run `npm run lint`.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/): `<type>: <description>`, in English, imperative mood, lowercase, no trailing period. Types used in this repo: `chore`, `docs`, `feat`, `fix`, `refactor`, `test`.

Examples:

- `chore: migrate to TypeScript with tsc build`
- `docs: translate README to English`
- `refactor: rename rule files to snake_case`

Keep each commit scoped to one logical change.

## Build and layout

- Sources live in `src/` and are TypeScript (`src/rules/`, `src/eslint.ts`, `src/oxlint.ts`, `src/cli.ts`).
- `npm run build` runs `tsc` and emits JS plus declarations to `dist/`. Do not commit `dist/` and do not keep hand-written `.d.ts` files.
- `package.json` `exports` and `bin` point to `dist/`.
- `npm run lint` builds first, then lints the repo with its own config (`eslint.config.js`, importing `@oniryk/lint/eslint`). Code must pass these rules.
- This package also ships its own base rules (`no-restricted-syntax` limits functions to at most 2 parameters) — function signatures must follow them.
