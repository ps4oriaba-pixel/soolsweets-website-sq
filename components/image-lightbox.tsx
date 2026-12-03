'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

export interface LightboxItem {
  src: string
  alt: string
  title: string
  slug: string
}

interface ImageLightboxProps {
  items: LightboxItem[]
  index: number
  onClose: () => void
  onIndexChange: (index: number) => void
  /** נקרא לפני מעבר לעמוד הפריט, כדי לשמור את מיקום הגלילה בתוצאות */
  onNavigate?: () => void
}

// הגדלת תמונה מתוצאות החיפוש: התמונה מוצגת בשלמותה, בלי חיתוך
export default function ImageLightbox({ items, index, onClose, onIndexChange, onNavigate }: ImageLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const item = items[index]
  const count = items.length

  const prev = () => onIndexChange((index - 1 + count) % count)
  const next = () => onIndexChange((index + 1) % count)

  // מקלדת: Esc סוגר, חיצים מעבירים (בעברית: ימין = הקודם)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onIndexChange((index + 1) % count)
      if (e.key === 'ArrowRight') onIndexChange((index - 1 + count) % count)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [index, count, onClose, onIndexChange])

  // נעילת גלילה ברקע בזמן שהחלון פתוח, ומיקוד על כפתור הסגירה
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  if (!item) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`תמונה ${index + 1} מתוך ${count}: ${item.alt}`}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-accent/90 backdrop-blur-sm px-4 py-6"
      onClick={onClose}
    >
      {/* סרגל עליון: מונה וסגירה */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-4" onClick={(e) => e.stopPropagation()}>
        <span className="text-background/80 text-sm font-medium">
          {index + 1} / {count}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/60 text-background hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-background"
          aria-label="סגור"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="flex w-full max-w-3xl flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.src}
          alt={item.alt}
          className="max-h-[70vh] max-w-full h-auto w-auto rounded-2xl object-contain shadow-2xl"
        />

        <div className="flex flex-col items-center gap-2 text-center">
          <p className="text-background text-sm font-semibold">{item.title}</p>
          <Link
            href={`/gallery/${item.slug}`}
            onClick={onNavigate}
            className="rounded-full bg-background px-5 py-2 text-sm font-semibold text-foreground shadow hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            לצפייה בכל תמונות הפריט
          </Link>
        </div>
      </div>

      {/* מעבר בין תמונות */}
      {count > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-accent/60 text-background hover:bg-accent md:right-6"
            aria-label="תמונה קודמת"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-accent/60 text-background hover:bg-accent md:left-6"
            aria-label="תמונה הבאה"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </>
      )}
    </div>
  )
}
