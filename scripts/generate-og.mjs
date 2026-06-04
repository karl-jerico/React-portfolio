/**
 * Generates the social share (Open Graph) image at public/og-image.png (1200x630).
 * Run with: `node scripts/generate-og.mjs`
 */
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public', 'og-image.png')

const W = 1200
const H = 630
const FONT = "'Segoe UI', 'Poppins', system-ui, Arial, sans-serif"

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#0f1115"/>
  <!-- decorative blobs -->
  <circle cx="1060" cy="120" r="200" fill="#c8f169" opacity="0.16"/>
  <circle cx="160" cy="540" r="170" fill="#7cc9f0" opacity="0.16"/>

  <!-- monogram badge -->
  <rect x="80" y="80" width="84" height="84" rx="20" fill="#7cc9f0"/>
  <text x="122" y="138" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="700" fill="#0f1115">KJ</text>

  <!-- eyebrow -->
  <text x="82" y="300" font-family="${FONT}" font-size="30" font-weight="600" fill="#7cc9f0" letter-spacing="2">SOFTWARE ENGINEER</text>

  <!-- name -->
  <text x="80" y="380" font-family="${FONT}" font-size="76" font-weight="700" fill="#f3f4f6">Karl Jerico De La Peña</text>

  <!-- tagline -->
  <text x="82" y="440" font-family="${FONT}" font-size="32" font-weight="400" fill="#9aa0ab">Building reliable, modern web applications.</text>

  <!-- tag pills -->
  <g font-family="${FONT}" font-size="26" font-weight="600">
    <rect x="80" y="500" width="150" height="56" rx="28" fill="#1a1d24"/>
    <text x="155" y="537" text-anchor="middle" fill="#f3f4f6">Vue.js</text>
    <rect x="248" y="500" width="160" height="56" rx="28" fill="#1a1d24"/>
    <text x="328" y="537" text-anchor="middle" fill="#f3f4f6">Laravel</text>
    <rect x="426" y="500" width="180" height="56" rx="28" fill="#1a1d24"/>
    <text x="516" y="537" text-anchor="middle" fill="#f3f4f6">Full-Stack</text>
  </g>
</svg>`

await sharp(Buffer.from(svg)).png().toFile(out)
console.log(`Wrote ${out} (${W}x${H})`)
