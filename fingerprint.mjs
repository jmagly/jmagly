// node fingerprint.mjs > assets/ring.svg     (Node 18+, no dependencies)
// To render offline, pass a copy of UPLOAD-MANIFEST.json as the first argument.
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'

const url = 'https://huggingface.co/OBLITERATUS/Kimi-K3.1-Pro-OBLITERATED/raw/main/UPLOAD-MANIFEST.json'
const expected = '0ebaff8b45f5832b889dc788448dcee812894422f173251b7878b144605b72dd'

async function getManifest() {
  if (process.argv[2]) return readFile(process.argv[2])
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) })
  if (!response.ok) throw new Error(`Manifest request failed (HTTP ${response.status})`)
  return Buffer.from(await response.arrayBuffer())
}

// Pin the artwork to the December 14 release. This checks the manifest only.
const data = await getManifest()
if (createHash('sha256').update(data).digest('hex') !== expected) {
  throw new Error('Manifest differs from the published release record.')
}
const files = JSON.parse(data).weight_files

function color(byte) {
  if (byte < 72) return '#4b89ac'
  if (byte < 141) return '#50c2d0'
  if (byte < 204) return '#77f7e6'
  if (byte < 236) return '#d8fff5'
  return '#ffb169'
}

// As in the banner, start at noon and rotate clockwise in manifest order.
// Each digest runs from the center out. Brighter tiles have larger byte values.
function spoke(file, index) {
  const tiles = Array.from(Buffer.from(file.sha256, 'hex'), (byte, j) => {
    const radius = 80 + 4.37 * j
    const width = radius * 0.049
    const alpha = 0.12 + 0.88 * (byte / 255) ** 1.4
    return `<rect x="${(-width / 2).toFixed(2)}" y="-${radius.toFixed(2)}" width="${width.toFixed(2)}" height="3.2" rx=".7" fill="${color(byte)}" opacity="${alpha.toFixed(3)}"/>`
  })
  return `<g transform="rotate(${360 * index / files.length})">
<title>${file.path} · ${file.bytes.toLocaleString('en-US')} bytes</title>
${tiles.join('\n')}
<path d="M0 -225v-${index % 8 ? 4 : 11}" stroke="${index % 8 ? '#476875' : '#ffb169'}"/>
</g>`
}

const size = files.reduce((sum, f) => sum + f.bytes, 0)
console.log(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="1000" height="1000" role="img" aria-labelledby="title desc">
<title id="title">Obliteratus Kimi K3.1 Pro · weight files</title>
<desc id="desc">The 96 spokes show the 32 bytes of each weight file's SHA-256 checksum. They start at the top in file order and run clockwise.</desc>
<rect width="500" height="500" fill="#09141f" rx="14"/>
<g transform="translate(250,250)">
<circle r="73" fill="none" stroke="#527888"/>
${files.map(spoke).join('\n')}
<g text-anchor="middle" font-family="monospace">
<text y="-26" fill="#89efdf" font-size="10" letter-spacing="1">KIMI K3.1 PRO</text>
<text y="10" fill="#f8fbff" font-size="27" font-weight="bold">${(size / 1e12).toFixed(2)} TB</text>
<text y="33" fill="#ffb169" font-size="11">${files.length} SHARDS</text>
</g></g></svg>`)
