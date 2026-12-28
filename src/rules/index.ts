import type { Linter } from 'eslint'
import { braceStyle } from './braceStyle.js'
import { curly } from './curly.js'
import { indent } from './indent.js'
import { noNestedTernary } from './noNestedTernary.js'
import { noRestrictedSyntax } from './noRestrictedSyntax.js'
import { noUnusedVars } from './noUnusedVars.js'
import { objectShorthand } from './objectShorthand.js'
import { paddingLineBetweenStatements } from './paddingLineBetweenStatements.js'
import { preferConst } from './preferConst.js'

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
