import type { Linter } from 'eslint'

export const paddingLineBetweenStatements: Linter.RuleEntry = [
  'error',
  { blankLine: 'always', prev: '*', next: 'block-like' },
  { blankLine: 'always', prev: 'block-like', next: '*' },
]
