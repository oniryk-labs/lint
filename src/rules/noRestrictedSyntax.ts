import type { Linter } from 'eslint'

export const noRestrictedSyntax: Linter.RuleEntry = [
  'error',
  {
    selector: ':function[params.length>2]',
    message:
      'Functions must have at most 2 parameters. Use named arguments instead: fn({ a, b, c }).',
  },
]
