import sharp from 'sharp'

const ALPHA_THRESHOLD = 24
const HALO_RADIUS = 8
const TRIM_PADDING = 6

/**
 * Cleans an AI background-removal result:
 *  1. keeps only the largest connected region (drops stray fragments the AI kept, e.g. a railing post),
 *  2. erases a small halo around the removed fragments,
 *  3. trims the transparent margins.
 *
 * @param {Buffer} input a PNG (or any sharp-readable image) with an alpha channel
 * @returns {Promise<{ buffer: Buffer, width: number, height: number, removedRegions: number }>}
 */
export async function cleanCutout(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: W, height: H } = info
  const N = W * H
  const isSolid = (p) => data[p * 4 + 3] > ALPHA_THRESHOLD

  // Label connected regions with an iterative flood fill.
  const label = new Int32Array(N)
  const stack = new Int32Array(N)
  const sizes = [0]
  let next = 1
  for (let start = 0; start < N; start++) {
    if (label[start] || !isSolid(start)) continue
    let sp = 0
    let size = 0
    stack[sp++] = start
    label[start] = next
    while (sp) {
      const p = stack[--sp]
      size++
      const x = p % W
      const y = (p / W) | 0
      const visit = (q) => {
        if (!label[q] && isSolid(q)) {
          label[q] = next
          stack[sp++] = q
        }
      }
      if (x > 0) visit(p - 1)
      if (x < W - 1) visit(p + 1)
      if (y > 0) visit(p - W)
      if (y < H - 1) visit(p + W)
    }
    sizes[next++] = size
  }

  let main = 1
  for (let i = 2; i < sizes.length; i++) if (sizes[i] > sizes[main]) main = i

  // Grow the removed regions slightly so their soft, semi-transparent edge disappears too.
  const grown = new Uint8Array(N)
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const l = label[y * W + x]
      if (!l || l === main) continue
      for (let dy = Math.max(0, y - HALO_RADIUS); dy <= Math.min(H - 1, y + HALO_RADIUS); dy++) {
        for (let dx = Math.max(0, x - HALO_RADIUS); dx <= Math.min(W - 1, x + HALO_RADIUS); dx++) grown[dy * W + dx] = 1
      }
    }
  }

  let minX = W, minY = H, maxX = 0, maxY = 0
  for (let p = 0; p < N; p++) {
    if (grown[p] && label[p] !== main) data[p * 4 + 3] = 0
    if (isSolid(p)) {
      const x = p % W
      const y = (p / W) | 0
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }
  }

  const left = Math.max(0, minX - TRIM_PADDING)
  const top = Math.max(0, minY - TRIM_PADDING)
  const width = Math.min(W, maxX + TRIM_PADDING) - left
  const height = Math.min(H, maxY + TRIM_PADDING) - top
  const buffer = await sharp(data, { raw: { width: W, height: H, channels: 4 } })
    .extract({ left, top, width, height })
    .png({ compressionLevel: 9 })
    .toBuffer()

  return { buffer, width, height, removedRegions: sizes.length - 2 }
}
