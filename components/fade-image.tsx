'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import type { ComponentProps } from 'react'

// תמונה שמופיעה בהדרגה (fade) כשהיא נטענת, במקום "לקפוץ" פתאום על הרקע.
// לא לשימוש בתמונה הראשית של העמוד (LCP) - שם התמונה צריכה להיות גלויה מיד.
export default function FadeImage({ className = '', onLoad, ...props }: ComponentProps<typeof Image>) {
  const [loaded, setLoaded] = useState(false)
  const ref = useRef<HTMLImageElement>(null)

  // תמונה שכבר נטענה (מהמטמון) לפני שה-React התחבר
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true)
  }, [])

  return (
    <Image
      {...props}
      ref={ref}
      onLoad={(e) => {
        setLoaded(true)
        onLoad?.(e)
      }}
      className={`${className} transition-opacity duration-500 ease-out ${loaded ? 'opacity-100' : 'opacity-0'}`}
    />
  )
}
