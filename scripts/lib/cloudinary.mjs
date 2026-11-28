/**
 * Minimal signed-upload helper for Cloudinary (no SDK needed).
 * Reads credentials from `.env.local`. The API secret stays in this Node process —
 * it is never bundled into the web app.
 */
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

try {
  process.loadEnvFile(new URL('../../.env.local', import.meta.url))
} catch {
  /* fall back to variables already in the environment */
}

const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: apiKey, CLOUDINARY_API_SECRET: apiSecret } = process.env

if (!cloud || !apiKey || !apiSecret) {
  console.error('Missing CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET in .env.local')
  process.exit(1)
}

export const cloudName = cloud
export const ROOT_FOLDER = 'dinesh-portfolio-new'

const MIME = { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' }

/** SHA-1 over the alphabetically sorted params plus the secret, as Cloudinary requires. */
function sign(params) {
  const toSign = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join('&')
  return createHash('sha1').update(toSign + apiSecret).digest('hex')
}

/**
 * Uploads one local image into `dinesh-portfolio-new/<folder>` and resolves with Cloudinary's response.
 * `params` are extra signed upload parameters (e.g. `background_removal`).
 */
export async function uploadImage(filePath, { folder, publicId, params = {} }) {
  const signed = {
    folder: `${ROOT_FOLDER}/${folder}`,
    public_id: publicId,
    overwrite: 'true',
    invalidate: 'true',
    unique_filename: 'false',
    timestamp: Math.floor(Date.now() / 1000),
    ...params,
  }

  const form = new FormData()
  for (const [key, value] of Object.entries(signed)) form.set(key, String(value))
  form.set('api_key', apiKey)
  form.set('signature', sign(signed))

  const bytes = await readFile(filePath)
  const type = MIME[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream'
  form.set('file', new Blob([bytes], { type }), path.basename(filePath))

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: 'POST', body: form })
  const json = await response.json()
  if (!response.ok) throw new Error(json?.error?.message ?? `Upload failed (${response.status})`)
  return json
}
