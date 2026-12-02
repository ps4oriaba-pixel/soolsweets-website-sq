import Image from 'next/image'
import FadeImage from '@/components/fade-image'
import { getImageRatio, shouldSkipImageOptimization } from '@/lib/image-ratios'
import { BackButton } from '@/components/back-button'

interface FramedHeroProps {
  src: string
  alt: string
  // portrait = תמונות אנכיות (פריטים), landscape = תמונות לרוחב (קטגוריות)
  variant: 'portrait' | 'landscape'
}

// תמונה עליונה: מוצגת שלמה (בלי חיתוך) בתוך מסגרת, ומאחוריה אותה תמונה במטושטש קל.
export default function FramedHero({ src, alt, variant }: FramedHeroProps) {
  const skip = shouldSkipImageOptimization(src)
  // רוחב/גובה אמיתיים של התמונה, כדי שהמסגרת תשמור את הגודל הסופי שלה לפני שהתמונה נטענת
  const [rw, rh] = getImageRatio(src).split('/').map(Number)
  const imgW = 1200
  const imgH = Math.round((imgW * rh) / rw)
  const maxHeight =
    variant === 'portrait' ? 'max-h-[324px] md:max-h-[480px]' : 'max-h-[210px] md:max-h-[360px]'

  return (
    <section className="relative overflow-hidden bg-secondary/40">
      <FadeImage
        src={src}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        quality={50}
        unoptimized={skip}
        className="object-cover object-center scale-110 blur-[5px] saturate-[1.1]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 to-background/30" />
      <div className="absolute right-4 top-4 z-20">
        <BackButton variant="icon" />
      </div>
      <div className="relative z-10 flex justify-center px-4 pt-6 pb-14 md:pt-10 md:pb-16">
        <div className="overflow-hidden rounded-3xl border-[5px] border-card bg-card shadow-2xl">
          <Image
            src={src}
            alt={alt}
            width={imgW}
            height={imgH}
            preload
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 768px) 90vw, 480px"
            quality={90}
            unoptimized={skip}
            style={{ width: 'auto', height: 'auto' }}
            className={`block max-w-[calc(100vw-3rem)] ${maxHeight}`}
          />
        </div>
      </div>
    </section>
  )
}
