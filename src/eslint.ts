import js from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import type { Linter } from 'eslint'
import tseslint from 'typescript-eslint'
import { rules } from './rules/index.js'

export const javascript: Linter.Config = {
  name: 'oniryk/javascript',
  files: ['**/*.{js,jsx,mjs,cjs}'],
  plugins: {
    stylistic,
  },
  rules: {
    ...js.configs.recommended.rules,
    ...rules,
  },
}

export const typescript: Linter.Config = {
  name: 'oniryk/typescript',
  files: ['**/*.{ts,tsx,mts,cts}'],
  plugins: {
    stylistic,
    '@typescript-eslint': tseslint.plugin,
  },
  languageOptions: {
    parser: tseslint.parser,
  },
  rules: {
    ...js.configs.recommended.rules,
    ...tseslint.configs.eslintRecommended.rules,
    ...rules,
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': rules['no-unused-vars'],
  },
}

export default [javascript, typescript]
