'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

// תפריט נגישות צף. ההתאמות נשמרות בדפדפן של המבקר בלבד (localStorage) ומופעלות
// באמצעות מחלקות על רכיב ה-html (ראו app/globals.css, בלוק "תפריט נגישות").
// התפריט הוא כלי עזר למבקרים, ואינו מחליף נגישות של האתר עצמו.

const STORAGE_KEY = 'a11yPrefs'
const OPEN_EVENT = 'open-a11y'

type Prefs = {
  text: number
  lh: number
  align: number
  font: number
  contrast: number
  gray: number
  noimg: number
  noanim: number
  links: number
  headings: number
  focus: number
}

const DEFAULTS: Prefs = {
  text: 0,
  lh: 0,
  align: 0,
  font: 0,
  contrast: 0,
  gray: 0,
  noimg: 0,
  noanim: 0,
  links: 0,
  headings: 0,
  focus: 0,
}

type Option = {
  key: keyof Prefs
  label: string
  max: number
  levels?: string[] // תיאור קצר לכל רמה (ברמה 0 אין תיאור)
  icon: ReactNode
}

const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'h-5 w-5',
  'aria-hidden': true,
}

const icons = {
  text: (
    <svg {...svgProps}>
      <path d="M4 7V5h10v2M9 5v14M7 19h4M14 11h6M17 11v8M15.5 19h3" />
    </svg>
  ),
  lh: (
    <svg {...svgProps}>
      <path d="M4 6h16M4 12h16M4 18h16" />
      <path d="M20 9v6M18.5 10.5 20 9l1.5 1.5M18.5 13.5 20 15l1.5-1.5" />
    </svg>
  ),
  align: (
    <svg {...svgProps}>
      <path d="M4 6h16M4 10h10M4 14h16M4 18h10" />
    </svg>
  ),
  font: (
    <svg {...svgProps}>
      <path d="M4 18 9 6l5 12M5.8 14h6.4M16 18l2.5-6 2.5 6M17 16h3" />
    </svg>
  ),
  contrast: (
    <svg {...svgProps}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4v16" />
      <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
    </svg>
  ),
  gray: (
    <svg {...svgProps}>
      <path d="M12 3.5s6 6 6 10.2A6 6 0 0 1 6 13.7C6 9.5 12 3.5 12 3.5z" />
      <path d="M12 3.5v16" />
    </svg>
  ),
  noimg: (
    <svg {...svgProps}>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="m4 16 4.5-4.5L13 16M14 13l2-2 4 4M3 3l18 18" />
    </svg>
  ),
  noanim: (
    <svg {...svgProps}>
      <circle cx="12" cy="12" r="8" />
      <path d="M10 9v6M14 9v6" />
    </svg>
  ),
  links: (
    <svg {...svgProps}>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </svg>
  ),
  focus: (
    <svg {...svgProps}>
      <rect x="4" y="4" width="16" height="16" rx="3" strokeDasharray="3 2.5" />
      <path d="m10 9 5 3-2.2.8L12 15z" fill="currentColor" />
    </svg>
  ),
  headings: (
    <svg {...svgProps}>
      <path d="M5 5v14M13 5v14M5 12h8M17 9l3-1.5V19" />
    </svg>
  ),
}

const SECTIONS: { title: string; options: Option[] }[] = [
  {
    title: 'טקסט',
    options: [
      { key: 'text', label: 'טקסט גדול יותר', max: 3, levels: ['', 'גדול', 'גדול מאוד', 'ענק'], icon: icons.text },
      { key: 'lh', label: 'גובה שורה', max: 3, levels: ['', 'מרווח', 'מרווח מאוד', 'מרווח במיוחד'], icon: icons.lh },
      { key: 'align', label: 'יישור טקסט', max: 3, levels: ['', 'לימין', 'למרכז', 'לשמאל'], icon: icons.align },
      { key: 'font', label: 'גופן קריא', max: 1, icon: icons.font },
    ],
  },
  {
    title: 'ויזואלי',
    options: [
      { key: 'contrast', label: 'ניגודיות', max: 2, levels: ['', 'כהה', 'בהיר'], icon: icons.contrast },
      { key: 'gray', label: 'גווני אפור', max: 2, levels: ['', 'חלקי', 'מלא'], icon: icons.gray },
      { key: 'noimg', label: 'הסתר תמונות', max: 1, icon: icons.noimg },
      { key: 'noanim', label: 'השהה אנימציות', max: 1, icon: icons.noanim },
    ],
  },
  {
    title: 'אוריינטציה',
    options: [
      { key: 'links', label: 'הדגש קישורים', max: 1, icon: icons.links },
      { key: 'headings', label: 'הדגש כותרות', max: 1, icon: icons.headings },
      { key: 'focus', label: 'הדגש פוקוס מקלדת', max: 1, icon: icons.focus },
    ],
  },
]

function readPrefs(): Prefs {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}') as Partial<Prefs>
    const next = { ...DEFAULTS }
    for (const key of Object.keys(DEFAULTS) as (keyof Prefs)[]) {
      const v = Number(parsed[key])
      if (Number.isInteger(v) && v >= 0) next[key] = v
    }
    return next
  } catch {
    return { ...DEFAULTS }
  }
}

function applyPrefs(prefs: Prefs) {
  const el = document.documentElement
  Array.from(el.classList)
    .filter((c) => c.startsWith('a11y-'))
    .forEach((c) => el.classList.remove(c))
  for (const key of Object.keys(prefs) as (keyof Prefs)[]) {
    if (prefs[key] > 0) el.classList.add(`a11y-${key}-${prefs[key]}`)
  }
}

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS)
  const [announce, setAnnounce] = useState('')
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  // טעינת ההעדפות השמורות (הסקריפט שב-head כבר הפעיל אותן לפני הציור)
  useEffect(() => {
    const saved = readPrefs()
    setPrefs(saved)
    applyPrefs(saved)
  }, [])

  // פתיחה מבחוץ (למשל מכפתור בעמוד הצהרת הנגישות)
  useEffect(() => {
    const onOpen = () => {
      setHidden(false)
      setOpen(true)
    }
    window.addEventListener(OPEN_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_EVENT, onOpen)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    window.setTimeout(() => triggerRef.current?.focus(), 0)
  }, [])

  // מקלדת: Esc סוגר, Tab נשאר בתוך החלונית
  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const items = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]'),
      )
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  const update = (next: Prefs, message: string) => {
    setPrefs(next)
    applyPrefs(next)
    setAnnounce(message)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // אחסון חסום – ההתאמה תפעל עד סגירת העמוד
    }
  }

  const cycle = (opt: Option) => {
    const level = (prefs[opt.key] + 1) % (opt.max + 1)
    const desc = level === 0 ? 'כבוי' : opt.max > 1 ? `רמה ${level} מתוך ${opt.max}` : 'פעיל'
    update({ ...prefs, [opt.key]: level }, `${opt.label}: ${desc}`)
  }

  const reset = () => update({ ...DEFAULTS }, 'כל ההתאמות אופסו')

  // קישור "דלג לתוכן הראשי": מוסתר חזותית ומופיע רק בלחיצת Tab
  const skipToMain = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const main = document.querySelector<HTMLElement>('main')
    if (!main) return
    main.setAttribute('tabindex', '-1')
    main.focus()
    main.scrollIntoView()
  }

  return (
    <div className="a11y-root" dir="rtl">
      <a
        href="#main"
        onClick={skipToMain}
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white focus:outline-none focus:ring-4 focus:ring-white"
      >
        דלג לתוכן הראשי
      </a>
      {!hidden && (
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="פתיחת תפריט נגישות"
        aria-haspopup="dialog"
        aria-expanded={open}
        className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-lg ring-2 ring-white transition-transform hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-foreground"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden="true">
          <circle cx="12" cy="4.6" r="2.1" />
          <path d="M5 8.2c0-.5.4-.9.9-.9h12.2c.5 0 .9.4.9.9s-.4.9-.9.9H14v4.1l1.9 6.3c.2.6-.2 1.2-.8 1.2-.4 0-.8-.3-.9-.7L12 14.6l-2.2 6.4c-.1.4-.5.7-.9.7-.6 0-1-.6-.8-1.2L10 13.2V9.1H5.9c-.5 0-.9-.4-.9-.9z" />
        </svg>
      </button>
      )}

      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>

      {open && (
        <>
          <div className="fixed inset-0 z-[70] bg-black/40 md:bg-transparent" onClick={close} aria-hidden="true" />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="תפריט נגישות"
            className="fixed inset-x-0 bottom-0 z-[80] flex max-h-[85vh] flex-col overflow-hidden rounded-t-3xl bg-white text-[#1A1A1A] shadow-2xl md:inset-x-auto md:bottom-20 md:right-4 md:w-[380px] md:rounded-3xl md:ring-1 md:ring-black/10"
          >
            <div className="flex items-center justify-between bg-brand px-5 py-4 text-white">
              <h2 className="text-lg font-bold">נגישות</h2>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="סגירת תפריט הנגישות"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              {SECTIONS.map((section) => (
                <section key={section.title} className="mb-5" aria-label={section.title}>
                  <h3 className="mb-2 px-1 text-sm font-bold text-[#6b5a57]">{section.title}</h3>
                  <ul className="flex flex-col gap-2">
                    {section.options.map((opt) => {
                      const level = prefs[opt.key]
                      const sub = opt.levels?.[level]
                      return (
                        <li key={opt.key}>
                          <button
                            type="button"
                            onClick={() => cycle(opt)}
                            aria-pressed={level > 0}
                            aria-label={
                              opt.max > 1
                                ? `${opt.label}${level > 0 ? `, רמה ${level} מתוך ${opt.max}` : ', כבוי'}`
                                : opt.label
                            }
                            className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-right transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                              level > 0 ? 'bg-[#FBDAD4] ring-2 ring-brand' : 'bg-[#FFF0ED] hover:bg-[#FBDAD4]'
                            }`}
                          >
                            <span
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                                level > 0 ? 'bg-brand text-white' : 'bg-white text-brand'
                              }`}
                            >
                              {opt.icon}
                            </span>
                            <span className="flex-1">
                              <span className="block text-[15px] font-semibold">{opt.label}</span>
                              {sub ? <span className="block text-xs text-[#6b5a57]">{sub}</span> : null}
                            </span>
                            <span className="flex shrink-0 gap-1" aria-hidden="true">
                              {Array.from({ length: opt.max }, (_, i) => (
                                <span
                                  key={i}
                                  className={`h-1.5 w-5 rounded-full ${i < level ? 'bg-brand' : 'bg-[#d8c9c6]'}`}
                                />
                              ))}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </section>
              ))}
            </div>

            <div className="border-t border-black/10 bg-[#FFF0ED] px-4 py-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={reset}
                  className="flex-1 rounded-full border-2 border-brand bg-white px-4 py-2.5 text-sm font-bold text-brand hover:bg-[#FBDAD4] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  איפוס הגדרות
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    setHidden(true)
                  }}
                  className="flex-1 rounded-full border-2 border-brand bg-white px-4 py-2.5 text-sm font-bold text-brand hover:bg-[#FBDAD4] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  הסתר כפתור
                </button>
              </div>
              <p className="mt-3 text-center text-xs text-[#6b5a57]">
                <Link href="/accessibility" onClick={() => setOpen(false)} className="font-semibold text-brand underline">
                  הצהרת נגישות
                </Link>
                {' · '}
                ההגדרות נשמרות במכשיר שלך בלבד
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
