import type { Linter } from 'eslint'
import { braceStyle } from './brace_style.js'
import { curly } from './curly.js'
import { indent } from './indent.js'
import { noNestedTernary } from './no_nested_ternary.js'
import { noRestrictedSyntax } from './no_restricted_syntax.js'
import { noUnusedVars } from './no_unused_vars.js'
import { objectShorthand } from './object_shorthand.js'
import { paddingLineBetweenStatements } from './padding_line_between_statements.js'
import { preferConst } from './prefer_const.js'

export const rules: Linter.RulesRecord = {
  curly,
  'no-nested-ternary': noNestedTernary,
  'no-restricted-syntax': noRestrictedSyntax,
  'object-shorthand': objectShorthand,
  'prefer-const': preferConst,
  'no-unused-vars': noUnusedVars,
  'stylistic/brace-style': braceStyle,
  'stylistic/indent': indent,
  'stylistic/padding-line-between-statements': paddingLineBetweenStatements,
}

export default rules
