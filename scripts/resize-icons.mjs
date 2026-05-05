import sharp from 'sharp'
import { copyFileSync, existsSync } from 'fs'

const src = process.argv[2] || 'public/logo.png'

if (!existsSync(src)) {
  console.error(`Source image not found: ${src}`)
  console.error('Usage: node scripts/resize-icons.mjs <path-to-image>')
  console.error('   or: place image at public/logo.png and run without args')
  process.exit(1)
}

if (src !== 'public/logo.png') {
  copyFileSync(src, 'public/logo.png')
  console.log('Copied → public/logo.png')
}

copyFileSync('public/logo.png', 'public/favicon.png')
console.log('Copied → public/favicon.png')

await sharp('public/logo.png').resize(192, 192).png().toFile('public/pwa-192x192.png')
console.log('Created → public/pwa-192x192.png')

await sharp('public/logo.png').resize(512, 512).png().toFile('public/pwa-512x512.png')
console.log('Created → public/pwa-512x512.png')

console.log('\nDone! Run: npm run build && firebase deploy')
