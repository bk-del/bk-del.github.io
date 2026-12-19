import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

// Display crops remove screenshot framing only. Keep supplied JPEGs unchanged.
const crops = [
  { id: 6574, top: 109, height: 1427 },
  { id: 6575, top: 296, height: 944 },
  { id: 6576, top: 296, height: 944 },
  { id: 6577, top: 296, height: 944 },
  { id: 6578, top: 296, height: 944 },
  { id: 6579, top: 296, height: 944 },
  { id: 6580, top: 90, height: 1198 },
]
await mkdir('public/assets/derived', { recursive: true })
for (const { id, top, height } of crops) {
  await sharp(`public/assets/arvp/IMG_${id}.jpeg`)
    .rotate()
    .extract({ left: 0, top, width: 709, height })
    .webp({ quality: 88 })
    .toFile(`public/assets/derived/arvp-${id}-display.webp`)
}
console.log('ARVP display crops generated; originals unchanged.')
