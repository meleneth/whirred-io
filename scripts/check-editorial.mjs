import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join, resolve, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../docs/', import.meta.url))
const errors = []
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if (entry.name.startsWith('.')) return []
    const path = join(dir, entry.name)
    return entry.isDirectory() ? walk(path) : path.endsWith('.md') ? [path] : []
  })
}
const pages = walk(root).sort()
const inventory = []
for (const path of pages) {
  const source = readFileSync(path, 'utf8').replace(/^\uFEFF/, '')
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)
  const entries = [...(frontmatter?.[1] ?? '').matchAll(/^editorialStatus[ \t]*:[ \t]*(.*)$/gm)]
  const status = entries[0]?.[1].trim().replace(/^['"]|['"]$/g, '') ?? 'draft'
  inventory.push({ path: relative(root,path), status })
  if (entries.length > 1) errors.push(relative(root,path) + ': duplicate editorialStatus')
  for (const [, raw] of entries) {
    const value = raw.trim()
    if (!/^(draft|published|'draft'|'published'|"draft"|"published")$/.test(value))
      errors.push(relative(root,path) + ': editorialStatus must be draft or published')
  }
}
const config = readFileSync(join(root,'.vitepress/config.ts'),'utf8')
const navigation = new Set()
for (const [, link] of config.matchAll(/\blink:\s*['"](\/[^'"]*)['"]/g)) {
  const route = link.split(/[?#]/)[0]
  navigation.add(route)
  const base = resolve(root, '.' + route)
  const candidates = route.endsWith('/') ? [join(base,'index.md')] : [base + '.md', join(base,'index.md')]
  if (!candidates.some(existsSync)) errors.push('Navigation target missing: ' + link)
}
// Keep catalog and sidebar coverage aligned without coupling authored prose
// to the presentation configuration.
for (const section of ['articles', 'projects']) {
  const index = readFileSync(join(root, section, 'index.md'), 'utf8')
  const links = new Set([...index.matchAll(/\]\((\/[^)#?]+)(?:#[^)]*)?\)/g)].map(match => match[1]))
  for (const route of navigation) {
    if (route.startsWith('/' + section + '/') && route !== '/' + section + '/' && !links.has(route))
      errors.push(section + '/index.md: navigation route not listed: ' + route)
  }
  for (const route of links) {
    if (route.startsWith('/' + section + '/') && route !== '/' + section + '/' && !navigation.has(route))
      errors.push(section + '/index.md: catalog route not in navigation: ' + route)
  }
}
if (process.argv.includes('--report')) {
  for (const item of inventory) console.log(item.status.padEnd(10) + ' ' + item.path)
  console.log(inventory.filter(item => item.status === 'published').length + ' published / ' + inventory.length + ' Markdown files')
}
if (errors.length) {
  for (const error of errors) console.error(error)
  process.exitCode = 1
} else {
  console.log('Editorial metadata and literal navigation targets checked across ' + pages.length + ' Markdown files.')
}
