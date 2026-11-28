/**
 * Uploads the portfolio's images to Cloudinary (folder `dinesh-portfolio-new/…`) and writes
 * `scripts/cloudinary-manifest.json`, which maps each image to its public_id and size.
 *
 *   node scripts/cloudinary-upload.mjs "<folder containing the source images>"
 *
 * Re-running is safe: uploads overwrite the same public_ids.
 * The hero cutout is produced separately by `scripts/hero-cutout.mjs`.
 */
import { writeFile } from 'node:fs/promises'
import path from 'node:path'

import { ROOT_FOLDER, cloudName, uploadImage } from './lib/cloudinary.mjs'

const sourceDir = process.argv[2]
if (!sourceDir) {
  console.error('Usage: node scripts/cloudinary-upload.mjs <source-images-dir>')
  process.exit(1)
}

/** [folder, public id / file name (no extension)] — files are `<sourceDir>/<folder>/<name>.webp`. */
const images = [
  ['profile', 'about'],

  ['logos', 'was-media'],
  ['logos', 'ksw-techzone'],
  ['logos', 'orchid-college'],
  ['logos', 'nasa-college'],
  ['logos', 'soo-jung-school'],

  ['certificates', 'aws-cloud-practitioner'],
  ['certificates', 'git'],
  ['certificates', 'python-pandas-numpy'],
  ['certificates', 'php-mysql'],
  ['certificates', 'js-bootstrap-php'],
  ['certificates', 'js-jquery-react'],
  ['certificates', 'frontend'],

  ['projects', 'resumebuilder'],
  ['projects', 'gpt-3'],
  ['projects', 'emall'],
  ['projects', 'nextgen'],
  ['projects', 'gadgethub'],
  ['projects', 'job-sathi'],
]

const manifest = {}
for (const [folder, name] of images) {
  const file = path.join(sourceDir, folder, `${name}.webp`)
  const result = await uploadImage(file, { folder, publicId: name })
  manifest[`${folder}/${name}`] = {
    publicId: result.public_id,
    width: result.width,
    height: result.height,
    format: result.format,
    bytes: result.bytes,
  }
  console.log(`✓ ${folder}/${name}`.padEnd(44), `${(result.bytes / 1024).toFixed(0)} KB`)
}

// The hero cutout already exists (created by hero-cutout.mjs); look up its details.
const auth = Buffer.from(`${process.env.CLOUDINARY_API_KEY}:${process.env.CLOUDINARY_API_SECRET}`).toString('base64')
const heroId = `${ROOT_FOLDER}/profile/hero-cutout`
const hero = await (
  await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/resources/image/upload/${heroId}`, {
    headers: { Authorization: `Basic ${auth}` },
  })
).json()
if (!hero.public_id) throw new Error(`Hero cutout not found on Cloudinary: ${JSON.stringify(hero)}`)
manifest['profile/hero-cutout'] = {
  publicId: hero.public_id,
  width: hero.width,
  height: hero.height,
  format: hero.format,
  bytes: hero.bytes,
}
console.log('✓ profile/hero-cutout (existing)'.padEnd(44), `${(hero.bytes / 1024).toFixed(0)} KB`)

await writeFile(new URL('./cloudinary-manifest.json', import.meta.url), JSON.stringify(manifest, null, 2) + '\n')
console.log(`\nWrote scripts/cloudinary-manifest.json (${Object.keys(manifest).length} images)`)
