import { spawn } from 'node:child_process'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const root = resolve(__dirname, '..')

const appName = process.argv[2]
if (!appName) {
  console.error('Usage: node scripts/vue-dev.mjs <app-name>')
  console.error('Available apps: src/vue-apps/<app-name>/')
  process.exit(1)
}

const appDir = resolve(root, 'src/vue-apps', appName)
console.log(`Starting standalone dev for: ${appName}`)
console.log(`  Directory: ${appDir}`)

const vite = spawn('npx', ['vite', appDir, '--open', '--host'], {
  cwd: root,
  stdio: 'inherit',
  shell: true,
})

process.on('SIGINT', () => {
  vite.kill('SIGINT')
  process.exit(0)
})
