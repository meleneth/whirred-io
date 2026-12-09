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
const pages = walk(root)
for (const path of pages) {
  const source = readFileSync(path, 'utf8').replace(/^\uFEFF/, '')
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)
  if (!frontmatter) continue
  const entries = [...frontmatter[1].matchAll(/^editorialStatus[ \t]*:[ \t]*(.*)$/gm)]
  if (entries.length > 1) errors.push(relative(root,path) + ': duplicate editorialStatus')
  for (const [, raw] of entries) {
    const value = raw.trim()
    if (!/^(draft|published|'draft'|'published'|"draft"|"published")$/.test(value))
      errors.push(relative(root,path) + ': editorialStatus must be draft or published')
  }
}
const config = readFileSync(join(root,'.vitepress/config.ts'),'utf8')
for (const [, link] of config.matchAll(/\blink:\s*['"](\/[^'"]*)['"]/g)) {
  const route = link.split(/[?#]/)[0]
  const base = resolve(root, '.' + route)
  const candidates = route.endsWith('/') ? [join(base,'index.md')] : [base + '.md', join(base,'index.md')]
  if (!candidates.some(existsSync)) errors.push('Navigation target missing: ' + link)
}
if (errors.length) {
  for (const error of errors) console.error(error)
  process.exitCode = 1
} else {
  console.log('Editorial metadata and literal navigation targets checked across ' + pages.length + ' Markdown files.')
}
