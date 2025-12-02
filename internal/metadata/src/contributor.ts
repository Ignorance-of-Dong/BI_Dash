import path from 'path'
import { existsSync } from 'fs'
import consola from 'consola'
import chalk from 'chalk'
import {
  ensureDir,
  errorAndExit,
  projRoot,
  writeJson,
} from '@factverse-bi/build-utils'

const pathOutput = path.resolve(__dirname, '..', 'dist')
const pathDest = path.resolve(pathOutput, 'contributors.json')

async function main() {
  await ensureDir(pathOutput)

  let contributors: Record<string, any> = {}
  if (process.env.DEV) {
    if (existsSync(pathDest)) return
    contributors = {}
  } else {
    // TODO: Implement contributor fetching logic
    contributors = {}
  }

  await writeJson(pathDest, contributors)
  consola.success(chalk.green('Contributors generated'))
}

main()

