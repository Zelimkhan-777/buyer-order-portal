import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const sourceRoot = fileURLToPath(new URL('../src/', import.meta.url))
const layers = ['app', 'pages', 'widgets', 'features', 'entities', 'shared']
const errors = []

function filesIn(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name)
    return entry.isDirectory() ? filesIn(fullPath) : /\.tsx?$/.test(entry.name) ? [fullPath] : []
  })
}

function location(file) {
  const parts = path.relative(sourceRoot, file).split(path.sep)
  return { layer: parts[0], slice: parts[1], parts }
}

function moduleNames(contents) {
  const lines = contents.split(/\r?\n/)
  const names = []
  for (let index = 0; index < lines.length; index += 1) {
    if (!/^\s*import\b/.test(lines[index]) && !/^\s*export\s+(?:type\s+)?[{*]/.test(lines[index])) {
      continue
    }
    let declaration = lines[index]
    for (let offset = 0; offset < 20; offset += 1) {
      const match =
        declaration.match(/\bfrom\s*['"]([^'"]+)['"]/) ||
        declaration.match(/^\s*import\s*['"]([^'"]+)['"]/)
      if (match) {
        names.push(match[1])
        break
      }
      if (index + 1 >= lines.length || /^\s*(?:import|export)\b/.test(lines[index + 1])) break
      declaration += `\n${lines[++index]}`
    }
  }
  return names
}

for (const file of filesIn(sourceRoot)) {
  const source = location(file)
  const contents = readFileSync(file, 'utf8')

  for (const name of moduleNames(contents)) {
    if (!name.startsWith('@/') && !name.startsWith('.')) continue

    const targetPath = name.startsWith('@/')
      ? path.resolve(sourceRoot, name.slice(2))
      : path.resolve(path.dirname(file), name)
    const target = location(targetPath)
    const label = `${path.relative(sourceRoot, file)} → ${name}`
    const fromRank = layers.indexOf(source.layer)
    const toRank = layers.indexOf(target.layer)

    if (toRank < 0 || fromRank < 0) {
      errors.push(`${label}: неизвестный слой`)
    } else if (toRank < fromRank) {
      errors.push(`${label}: зависимость направлена к верхнему слою`)
    } else if (
      target.layer === source.layer &&
      !['app', 'shared'].includes(source.layer) &&
      source.slice !== target.slice
    ) {
      errors.push(`${label}: прямой импорт другого среза того же слоя`)
    } else if (
      target.layer !== 'shared' &&
      target.layer !== 'app' &&
      (target.layer !== source.layer || target.slice !== source.slice) &&
      target.parts.length > 2
    ) {
      errors.push(`${label}: используйте публичный index.ts среза`)
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exitCode = 1
} else {
  console.log('Границы FSD: OK')
}
