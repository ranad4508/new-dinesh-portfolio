/**
 * Builds `studio/seed/seed.ndjson` from `scripts/seed-content.mjs`.
 *
 *   node scripts/build-seed.mjs
 *
 * Then import it (from /studio, after `npx sanity login`):
 *   npx sanity dataset import seed/seed.ndjson --dataset production --replace
 */
import { mkdir, writeFile } from 'node:fs/promises'

try {
  process.loadEnvFile(new URL('../.env.local', import.meta.url))
} catch {
  /* optional: only used to pre-fill the Cloudinary picker's API key */
}

const { seedDocuments } = await import('./seed-content.mjs')

const out = new URL('../studio/seed/', import.meta.url)
await mkdir(out, { recursive: true })
await writeFile(new URL('seed.ndjson', out), seedDocuments.map((doc) => JSON.stringify(doc)).join('\n') + '\n')

const counts = Object.entries(Object.groupBy(seedDocuments, (d) => d._type)).map(([type, docs]) => `${docs.length} ${type}`)
console.log(`Wrote studio/seed/seed.ndjson — ${seedDocuments.length} documents (${counts.join(', ')})`)
