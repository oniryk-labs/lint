import stylistic from '@stylistic/eslint-plugin'
import tseslint from 'typescript-eslint'
import { rules } from './rules.js'

export const javascript = {
  name: 'oniryk/javascript',
  files: ['**/*.{js,jsx,mjs,cjs}'],
  plugins: {
    stylistic,
  },
  rules,
}

export const typescript = {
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
    ...rules,
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': rules['no-unused-vars'],
  },
}

export default [javascript, typescript]
