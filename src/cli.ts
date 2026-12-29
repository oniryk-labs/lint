#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import { existsSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { parseArgs } from 'node:util'

const CONFIGS = {
  eslint: {
    file: 'eslint.config.js',
    content: `import oniryk from '@oniryk/lint/eslint'

export default [
  { ignores: ['node_modules/**', 'dist/**'] },
  ...oniryk,
]
`,
    deps: ['@oniryk/lint', '@eslint/js', 'eslint', 'typescript-eslint', '@stylistic/eslint-plugin'],
  },
  oxlint: {
    file: 'oxlint.config.ts',
    content: `import { defineConfig } from 'oxlint'
import oniryk from '@oniryk/lint/oxlint'

export default defineConfig({
  extends: [oniryk],
})
`,
    deps: ['@oniryk/lint', 'oxlint', '@stylistic/eslint-plugin'],
  },
}

type LinterName = keyof typeof CONFIGS

const PM = {
  npm: { add: ['install', '-D'] },
  pnpm: { add: ['add', '-D'] },
  yarn: { add: ['add', '-D'] },
  bun: { add: ['add', '-d'] },
}

type PackageManager = keyof typeof PM

function isPM(value: string): value is PackageManager {
  return Object.hasOwn(PM, value)
}

function detectPM(root: string): PackageManager {
  if (existsSync(join(root, 'pnpm-lock.yaml'))) {
    return 'pnpm'
  }

  if (existsSync(join(root, 'yarn.lock'))) {
    return 'yarn'
  }

  if (existsSync(join(root, 'bun.lock')) || existsSync(join(root, 'bun.lockb'))) {
    return 'bun'
  }

  return 'npm'
}

async function chooseLinter({ eslint, oxlint }: { eslint?: boolean, oxlint?: boolean }): Promise<LinterName> {
  if (eslint) {
    return 'eslint'
  }

  if (oxlint) {
    return 'oxlint'
  }

  if (!process.stdin.isTTY) {
    throw new Error('Pass --eslint or --oxlint.')
  }

  const rl = createInterface({ input: process.stdin, output: process.stdout })
  const answer = await rl.question('Which linter? [1] ESLint  [2] Oxlint (1): ')
  rl.close()

  if (answer.trim() === '2') {
    return 'oxlint'
  }

  return 'eslint'
}

async function setup(root: string, { linter, pm }: { linter: LinterName, pm: PackageManager }) {
  const { deps, file, content } = CONFIGS[linter]
  const [cmd, ...args] = PM[pm].add

  console.log(`Installing ${deps.join(', ')} with ${pm}...`)

  const result = spawnSync(pm, [cmd, ...args, ...deps], { cwd: root, stdio: 'inherit' })

  if (result.status !== 0) {
    throw new Error(`Failed to install dependencies with ${pm}.`)
  }

  const path = join(root, file)

  if (existsSync(path)) {
    console.log(`${file} already exists, keeping it as is.`)
  } else {
    writeFileSync(path, content)
    console.log(`${file} created.`)
  }

  console.log(`${linter} setup complete.`)
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      cwd: { type: 'string' },
      eslint: { type: 'boolean' },
      oxlint: { type: 'boolean' },
      pm: { type: 'string' },
    },
  })

  const [command] = positionals

  if (command !== 'setup') {
    console.error('Usage: oniryk-lint setup [--eslint | --oxlint] [--pm npm|pnpm|yarn|bun] [--cwd <dir>]')
    process.exitCode = 1
    return
  }

  if (values.eslint && values.oxlint) {
    throw new Error('Pick only one: --eslint or --oxlint.')
  }

  const root = resolve(values.cwd ?? process.cwd())

  if (!existsSync(join(root, 'package.json'))) {
    throw new Error(`No package.json found in ${root}.`)
  }

  const pm = values.pm ?? detectPM(root)

  if (!isPM(pm)) {
    throw new Error(`Invalid package manager: ${pm}. Use npm, pnpm, yarn or bun.`)
  }

  const linter = await chooseLinter(values)

  await setup(root, { linter, pm })
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
