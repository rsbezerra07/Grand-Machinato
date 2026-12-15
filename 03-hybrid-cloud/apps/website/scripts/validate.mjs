import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, relative } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const files = []
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (['.ts', '.tsx', '.css', '.html'].includes(extname(path))) files.push(path)
  }
}
walk(join(root, 'src'))
const source = files.map((path) => readFileSync(path, 'utf8')).join('\n')
const app = readFileSync(join(root, 'src/App.tsx'), 'utf8')
const expectedRoutes = ['services','products','products/:slug','solutions','industries','about','careers','contact','404','*']
const missingRoutes = expectedRoutes.filter((route) => !app.includes(`path="${route}"`))
const imageRefs = [...new Set([...source.matchAll(/["'](\/images\/[^"']+\.webp)["']/g)].map((match) => match[1]))]
const missingImages = imageRefs.filter((image) => !existsSync(join(root, 'public', image)))
const required = ['public/favicon.svg','public/robots.txt','public/sitemap.xml','vercel.json','README.md','ROADMAP.md','TESTING.md']
const missingFiles = required.filter((path) => !existsSync(join(root, path)))
const sceneNames = ['HomeHeroScene','PlatformScene','NexusScene','AtlasScene','FlowScene']
const missingScenes = sceneNames.filter((name) => !existsSync(join(root, `src/scenes/${name}.tsx`)))
if (missingRoutes.length || missingImages.length || missingFiles.length || missingScenes.length) {
  console.error(JSON.stringify({ missingRoutes, missingImages, missingFiles, missingScenes }, null, 2))
  process.exit(1)
}
console.log(`Validated ${expectedRoutes.length} route patterns plus the home index; the dynamic product route covers Nexus, Atlas, and Flow.`)
console.log(`Validated ${imageRefs.length} referenced WebP paths.`)
console.log(`Validated ${sceneNames.length} isolated scene modules and required deployment/SEO documentation.`)
console.log(`Scanned ${files.length} source files.`)
console.log(`Project: ${relative(process.cwd(), root) || '.'}`)
