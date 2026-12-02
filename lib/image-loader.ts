// Custom next/image loader.
//
// Cloudflare has no built-in Next.js image optimizer, so instead of resizing on demand we serve
// pre-generated WebP variants from public/img-v/<width>/... (created by
// scripts/generate-image-variants.py). Static assets are free and unlimited on Cloudflare.
// Requests wider than the largest variant use the largest variant (never the multi-MB original: it made LCP slow on phones). Anything outside /images/
// (e.g. remote URLs) is returned untouched.

import heroImages from './hero-images.json'

const WIDTHS = [480, 960]
const HERO_WIDTH = 1440 // רק לתמונות ראשיות (lib/hero-images.json) – נוצר ע"י scripts/generate-image-variants.py
const HEROES = new Set<string>(heroImages)
const EXT = /\.(webp|png|jpe?g)$/i

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  if (!src.startsWith('/images/')) return src
  const m = EXT.exec(src)
  if (!m) return src
  // רוחב גדול מהווריאנט הגדול ביותר (למשל נייד בצפיפות x3) – משתמשים בווריאנט הגדול ביותר ולא בקובץ המקור (PNG של 2-4MB)
  const w = width > WIDTHS[WIDTHS.length - 1] && HEROES.has(src)
    ? HERO_WIDTH
    : (WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1])
  return `/img-v/${w}${src.slice('/images'.length, src.length - m[0].length)}.webp`
}
