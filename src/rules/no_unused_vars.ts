import type { Linter } from 'eslint'

export const noUnusedVars: Linter.RuleEntry = [
  'error',
  {
    argsIgnorePattern: '^_',
    varsIgnorePattern: '^_',
    caughtErrorsIgnorePattern: '^_',
    ignoreRestSiblings: true,
  },
]
