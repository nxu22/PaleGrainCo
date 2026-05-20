import sharp from 'sharp'
import { readdirSync, mkdirSync, existsSync } from 'fs'
import { join, extname, basename, resolve } from 'path'
import { fileURLToPath } from 'url'

const ROOT = resolve(fileURLToPath(import.meta.url), '..', '..')
const SRC  = join(ROOT, 'photos')
const DEST = join(ROOT, 'public', 'photos')

if (!existsSync(DEST)) mkdirSync(DEST, { recursive: true })

const SUPPORTED = ['.heif', '.heic', '.jpg', '.jpeg', '.png', '.webp', '.tiff']

const files = readdirSync(SRC).filter(f => SUPPORTED.includes(extname(f).toLowerCase()))

console.log(`Converting ${files.length} files → public/photos/\n`)

for (const file of files) {
  const src     = join(SRC, file)
  const outName = basename(file, extname(file)) + '.jpg'
  const dest    = join(DEST, outName)

  try {
    await sharp(src)
      .rotate()
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(dest)
    console.log(`  ✓  ${file}  →  ${outName}`)
  } catch (err) {
    console.error(`  ✗  ${file}: ${err.message}`)
  }
}

console.log('\nDone.')
