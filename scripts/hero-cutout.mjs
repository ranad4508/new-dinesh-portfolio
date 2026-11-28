/**
 * Builds the transparent hero portrait and uploads it to Cloudinary.
 *
 *   node scripts/hero-cutout.mjs --source "<photo.png>"        full pipeline (spends one AI credit)
 *   node scripts/hero-cutout.mjs --existing "<public_id>"      reuse an already-processed Cloudinary asset
 *
 * Steps: crop → upload with Cloudinary AI background removal → wait → clean stray fragments →
 * upload the final PNG as `dinesh-portfolio-new/profile/hero-cutout` → delete the temporary asset.
 */
import { createHash } from 'node:crypto'
import { mkdtemp, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { parseArgs } from 'node:util'

import sharp from 'sharp'

import { cleanCutout } from './lib/clean-cutout.mjs'
import { ROOT_FOLDER, cloudName, uploadImage } from './lib/cloudinary.mjs'

const { values } = parseArgs({ options: { source: { type: 'string' }, existing: { type: 'string' } } })
if (!values.source && !values.existing) {
  console.error('Pass --source <photo> or --existing <cloudinary public_id>')
  process.exit(1)
}

const tmp = await mkdtemp(path.join(os.tmpdir(), 'hero-'))
let tempPublicId = values.existing

if (values.source) {
  // Crop around the subject and shrink — the AI step works on, and bills by, the uploaded image.
  const cropped = path.join(tmp, 'hero-source.jpg')
  await sharp(values.source)
    .rotate()
    .extract({ left: 600, top: 700, width: 3400, height: 5300 })
    .resize({ width: 1700 })
    .jpeg({ quality: 92 })
    .toFile(cropped)
  const up = await uploadImage(cropped, {
    folder: 'profile',
    publicId: 'hero-cutout-temp',
    params: { background_removal: 'cloudinary_ai' },
  })
  tempPublicId = up.public_id
  console.log('Uploaded source; waiting for AI background removal…')
}

// Poll the delivery URL until the transparent PNG is available.
const deliveryUrl = `https://res.cloudinary.com/${cloudName}/image/upload/f_png/${tempPublicId}`
let png
for (let attempt = 1; attempt <= 30; attempt++) {
  const res = await fetch(`${deliveryUrl}?cb=${Date.now()}`)
  if (res.ok) {
    const candidate = Buffer.from(await res.arrayBuffer())
    const stats = await sharp(candidate).stats()
    const alpha = stats.channels[3]
    if (alpha && alpha.min < 250) {
      png = candidate
      break
    }
  }
  await new Promise((resolve) => setTimeout(resolve, 4000))
}
if (!png) throw new Error('Timed out waiting for background removal')

const cleaned = await cleanCutout(png)
console.log(`Cleaned: removed ${cleaned.removedRegions} stray region(s), trimmed to ${cleaned.width}×${cleaned.height}`)

const finalFile = path.join(tmp, 'hero-cutout.png')
await writeFile(finalFile, cleaned.buffer)
const result = await uploadImage(finalFile, { folder: 'profile', publicId: 'hero-cutout' })
console.log('Uploaded:', result.secure_url, `(${(result.bytes / 1024).toFixed(0)} KB)`)

// Remove the temporary asset (signed destroy request).
const timestamp = Math.floor(Date.now() / 1000)
const toSign = `invalidate=true&public_id=${tempPublicId}&timestamp=${timestamp}`
const signature = createHash('sha1').update(toSign + process.env.CLOUDINARY_API_SECRET).digest('hex')
const form = new FormData()
form.set('public_id', tempPublicId)
form.set('invalidate', 'true')
form.set('timestamp', String(timestamp))
form.set('api_key', process.env.CLOUDINARY_API_KEY)
form.set('signature', signature)
const destroyed = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`, { method: 'POST', body: form })
console.log('Temporary asset removed:', (await destroyed.json()).result, `(${ROOT_FOLDER}/profile/hero-cutout is the final)`)
