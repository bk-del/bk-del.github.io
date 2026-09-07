import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve('public/assets')
const out = resolve(root, 'derived')
await mkdir(out, { recursive: true })

// Only remove almost-white pixels connected to the exterior background.
// This is deterministic masking, never generated or reconstructed hardware.
async function robotCutout(name) {
  const { data, info } = await sharp(`${root}/robots/${name}.png`).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width, height } = info
  const visited = new Uint8Array(width * height)
  const queue = new Int32Array(width * height)
  let read = 0
  let write = 0
  function add(x, y) {
    if (x < 0 || y < 0 || x >= width || y >= height) return
    const p = y * width + x
    if (visited[p]) return
    visited[p] = 1
    if (data[p * 4] < 242 || data[p * 4 + 1] < 242 || data[p * 4 + 2] < 242) return
    queue[write++] = p
  }
  for (let x = 0; x < width; x++) { add(x, 0); add(x, height - 1) }
  for (let y = 0; y < height; y++) { add(0, y); add(width - 1, y) }
  while (read < write) {
    const p = queue[read++]
    data[p * 4 + 3] = 0
    const x = p % width
    const y = Math.floor(p / width)
    add(x - 1, y); add(x + 1, y); add(x, y - 1); add(x, y + 1)
  }
  await sharp(data, { raw: { width, height, channels: 4 } }).webp({ quality: 92, alphaQuality: 100 }).toFile(`${out}/${name}.webp`)
}

await Promise.all([
  sharp(`${out}/alpine-clean-source.png`).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 88 }).toFile(`${out}/alpine-hero.webp`),
  sharp(`${out}/alpine-clean-source.png`).extract({ left: 210, top: 0, width: 970, height: 941 }).resize(900).webp({ quality: 86 }).toFile(`${out}/alpine-mobile.webp`),
  robotCutout('kenai'),
  robotCutout('koda'),
  sharp(`${root}/robots/arctos.png`).webp({ quality: 88 }).toFile(`${out}/arctos.webp`),
  sharp(`${root}/robots/garbage-collection-drone.png`).webp({ quality: 92 }).toFile(`${out}/drone.webp`),
  sharp(`${root}/hero/brendan-ski-reference-front.png`).extract({ left: 0, top: 296, width: 709, height: 944 }).webp({ quality: 86 }).toFile(`${out}/ski-front.webp`),
  sharp(`${root}/hero/brendan-ski-reference-back.png`).extract({ left: 0, top: 139, width: 709, height: 1258 }).webp({ quality: 85 }).toFile(`${out}/ski-back.webp`),
  sharp(`${root}/hero/brendan-ski-reference-snow.png`).extract({ left: 0, top: 296, width: 709, height: 944 }).webp({ quality: 85 }).toFile(`${out}/ski-snow.webp`),
])
console.log('Optimized assets saved in public/assets/derived/. Reference images unchanged.')
