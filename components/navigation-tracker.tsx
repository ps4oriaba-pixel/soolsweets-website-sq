'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

const STORAGE_KEY = 'navHistory'

// עוקב אחרי העמודים שנצפו, כולל מחרוזת החיפוש (?q=...), כדי שכפתור "חזור"
// יחזיר בדיוק לאותו עמוד – למשל לתוצאות חיפוש ולא לעמוד חיפוש ריק.
export function NavigationTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const search = searchParams.toString()
  const url = search ? `${pathname}?${search}` : pathname
  const prevUrl = useRef<string | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Skip if same url (e.g. re-renders)
    if (prevUrl.current === url) return
    prevUrl.current = url

    let stack: string[] = []
    try {
      const parsed = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) ?? '[]')
      if (Array.isArray(parsed)) stack = parsed.filter((s): s is string => typeof s === 'string' && s.startsWith('/') && !s.startsWith('//'))
    } catch {
      stack = []
    }

    const last = stack[stack.length - 1]

    // If navigating back (current page is second-to-last), pop the stack
    if (stack.length >= 2 && stack[stack.length - 2] === url) {
      stack.pop()
    } else if (last !== url) {
      // Normal forward navigation — push current page
      stack.push(url)
      // Keep stack size reasonable
      if (stack.length > 30) stack.shift()
    }

    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stack))

    // previousUrl is always the second-to-last entry
    const prev = stack.length >= 2 ? stack[stack.length - 2] : '/'
    window.sessionStorage.setItem('previousUrl', prev)
  }, [url])

  return null
}
