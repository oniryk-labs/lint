import { rules } from './rules.js'

export const oxlint = {
  jsPlugins: [{ name: 'stylistic', specifier: '@stylistic/eslint-plugin' }],
  rules,
}

export default oxlint
