/**
 * One-off / reusable image optimizer.
 * Resizes large source images to a sensible max width and converts them to WebP,
 * then removes the original file. Run with: `node scripts/optimize-images.mjs`
 */
import { readdir, stat, unlink } from 'node:fs/promises'
import { join, extname, basename, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ASSETS_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets')
const MAX_WIDTH = 1200
const QUALITY = 80
const CONVERTIBLE = new Set(['.png', '.jpg', '.jpeg'])

const kb = (bytes) => (bytes / 1024).toFixed(0) + ' KB'

const files = await readdir(ASSETS_DIR)
let before = 0
let after = 0

for (const file of files) {
  if (!CONVERTIBLE.has(extname(file).toLowerCase())) continue

  const inputPath = join(ASSETS_DIR, file)
  const outputPath = join(ASSETS_DIR, basename(file, extname(file)) + '.webp')

  const inputSize = (await stat(inputPath)).size
  await sharp(inputPath)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(outputPath)
  const outputSize = (await stat(outputPath)).size

  await unlink(inputPath)

  before += inputSize
  after += outputSize
  console.log(`${file}  ${kb(inputSize)} -> ${basename(outputPath)}  ${kb(outputSize)}`)
}

if (before === 0) {
  console.log('No PNG/JPG images to optimize.')
} else {
  const saved = (((before - after) / before) * 100).toFixed(1)
  console.log(`\nTotal: ${kb(before)} -> ${kb(after)}  (${saved}% smaller)`)
}
