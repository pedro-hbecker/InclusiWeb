import fs from 'fs'
import path from 'path'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'

const require = createRequire(import.meta.url)
const ImageTracer = require('imagetracerjs')
const { PNG } = require('pngjs')

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const iconPath = path.join(root, 'public', 'inclusiweb-icon.png')
const data = fs.readFileSync(iconPath)
const png = PNG.sync.read(data)
const imageData = { width: png.width, height: png.height, data: png.data }

const svg = ImageTracer.imagedataToSVG(imageData, {
  ltres: 0.5,
  qtres: 0.5,
  pathomit: 4,
  colorsampling: 0,
  numberofcolors: 3,
  mincolorratio: 0.01,
  colorquantcycles: 5,
  scale: 1,
  strokewidth: 0,
  blurradius: 0,
  blurdelta: 10,
  viewbox: true,
})

const out = path.join(root, 'public', 'inclusiweb-icon-traced.svg')
fs.writeFileSync(out, svg)
console.log('traced', out, svg.length)

// Extract palette sample
const colors = new Map()
for (const m of svg.matchAll(/fill="([^"]+)"/g)) {
  colors.set(m[1], (colors.get(m[1]) || 0) + 1)
}
console.log('fills', [...colors.entries()].sort((a, b) => b[1] - a[1]))
