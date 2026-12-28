import type { OxlintConfig } from 'oxlint'
import { rules } from './rules/index.js'

export const oxlint: OxlintConfig = {
  jsPlugins: [{ name: 'stylistic', specifier: '@stylistic/eslint-plugin' }],
  rules,
}

export default oxlint
