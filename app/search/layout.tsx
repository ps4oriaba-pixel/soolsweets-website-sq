import type { Metadata } from 'next'

// עמוד תוצאות חיפוש: לא נכנס לאינדקס של גוגל
export const metadata: Metadata = {
  title: 'חיפוש | SoolSweets',
  robots: { index: false, follow: true },
}

export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return children
}
