export const rules = {
  curly: 'error',
  'no-nested-ternary': 'error',
  'no-restricted-syntax': [
    'error',
    {
      selector: ':function[params.length>2]',
      message:
        'Functions must have at most 2 parameters. Use named arguments instead: fn({ a, b, c }).',
    },
  ],
  'object-shorthand': ['error', 'properties'],
  'prefer-const': 'error',
  'no-unused-vars': [
    'error',
    {
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_',
      caughtErrorsIgnorePattern: '^_',
      ignoreRestSiblings: true,
    },
  ],
  'stylistic/brace-style': ['error', '1tbs', { allowSingleLine: false }],
  'stylistic/indent': ['error', 2],
  'stylistic/padding-line-between-statements': [
    'error',
    { blankLine: 'always', prev: '*', next: 'block-like' },
    { blankLine: 'always', prev: 'block-like', next: '*' },
  ],
}

export default rules
