import { cp } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { delimiter } from 'node:path'
import { fileURLToPath } from 'node:url'

const { build } = createRequire(import.meta.url)('esbuild')
const root = fileURLToPath(new URL('../', import.meta.url))

await cp(new URL('../public/', import.meta.url), new URL('../dist/', import.meta.url), {
  recursive: true,
})

await build({
  absWorkingDir: root,
  nodePaths: process.env.NODE_PATH?.split(delimiter),
  entryPoints: { app: 'src/main.jsx' },
  outdir: 'dist',
  bundle: true,
  external: ['./assets/*'],
  minify: true,
  format: 'iife',
  jsx: 'automatic',
  target: ['chrome110', 'edge110', 'firefox110', 'safari16.4'],
})
