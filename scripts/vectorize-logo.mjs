import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { createRequire } from 'module'
import { execSync } from 'child_process'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const require = createRequire(import.meta.url)

function ensure(pkg) {
  try {
    return require(pkg)
  } catch {
    execSync(`npm install --no-save ${pkg}`, { stdio: 'inherit', cwd: root })
    return require(pkg)
  }
}

const ImageTracer = ensure('imagetracerjs')
const { PNG } = ensure('pngjs')

function pngToSvg(pngFile, outFile, opts = {}) {
  const data = fs.readFileSync(pngFile)
  const png = PNG.sync.read(data)
  const imageData = { width: png.width, height: png.height, data: png.data }
  const svg = ImageTracer.imagedataToSVG(imageData, {
    ltres: 0.8,
    qtres: 0.8,
    pathomit: 6,
    colorsampling: 2,
    numberofcolors: 4,
    mincolorratio: 0.015,
    colorquantcycles: 4,
    scale: 1,
    strokewidth: 0,
    blurradius: 0,
    blurdelta: 20,
    ...opts,
  })
  fs.writeFileSync(outFile, svg)
  console.log('wrote', path.relative(root, outFile), svg.length, `${png.width}x${png.height}`)
  return { png, svg }
}

const publicDir = path.join(root, 'public')
const iconPath = path.join(publicDir, 'inclusiweb-icon.png')
const logoPath = path.join(publicDir, 'inclusiweb-logo.png')

pngToSvg(iconPath, path.join(publicDir, 'inclusiweb-icon-traced.svg'))
pngToSvg(logoPath, path.join(publicDir, 'inclusiweb-logo-traced.svg'), {
  numberofcolors: 5,
  pathomit: 10,
})

const iconPng = fs.readFileSync(iconPath)
const iconB64 = iconPng.toString('base64')
const logoB64 = fs.readFileSync(logoPath).toString('base64')

const iconMeta = PNG.sync.read(iconPng)
const iconW = iconMeta.width
const iconH = iconMeta.height

fs.writeFileSync(
  path.join(publicDir, 'inclusiweb-icon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${iconW} ${iconH}" role="img" aria-label="InclusiWeb — mãos com coração">
  <image href="data:image/png;base64,${iconB64}" width="${iconW}" height="${iconH}" preserveAspectRatio="xMidYMid meet"/>
</svg>
`,
)

fs.writeFileSync(
  path.join(publicDir, 'inclusiweb-logo.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1536 1024" role="img" aria-label="InclusiWeb">
  <image href="data:image/png;base64,${logoB64}" width="1536" height="1024" preserveAspectRatio="xMidYMid meet"/>
</svg>
`,
)

fs.writeFileSync(
  path.join(publicDir, 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="InclusiWeb">
  <rect width="128" height="128" rx="28" fill="#FDFBF7"/>
  <image href="data:image/png;base64,${iconB64}" x="8" y="10" width="112" height="108" preserveAspectRatio="xMidYMid meet"/>
</svg>
`,
)

console.log('exact PNG-embedded SVGs ready')
