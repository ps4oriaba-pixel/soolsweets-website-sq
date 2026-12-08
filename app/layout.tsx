import type { Metadata, Viewport } from 'next'
import { Suspense } from 'react'
import Script from 'next/script'
import { Assistant, Cormorant_Garamond } from 'next/font/google'
import { NavigationTracker } from '@/components/navigation-tracker'
import FloatingWhatsApp from '@/components/floating-whatsapp'
import WhatsAppConversion from '@/components/whatsapp-conversion'
import AccessibilityWidget from '@/components/accessibility-widget'
import { SITE_URL } from '@/lib/site'
import './globals.css'

const assistant = Assistant({
  subsets: ['hebrew', 'latin'],
  variable: '--font-assistant',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: '700',
  style: 'italic',
  variable: '--font-cormorant',
  display: 'swap',
  // גופן הלוגו לא נטען מראש, כדי לא להתחרות בתמונה הראשית
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'עוגות מעוצבות ומארזים מתוקים בנס ציונה | SoolSweets',
  description:
    'SoolSweets – המתוקים של סול, קונדיטוריית בוטיק בנס ציונה. עוגות מעוצבות, עוגות בנטו, וינטג׳, מארזים מתוקים וקינוחים בעיצוב אישי. איסוף עצמי ומשלוחים בתיאום.',
  keywords: 'עוגות מעוצבות, קונדיטוריה ביתית, מארזים לאירועים, נס ציונה, SoolSweets, סלעית',
  // כתובת קנונית לכל עמוד: הנתיב של העמוד עצמו על הדומיין הראשי
  alternates: { canonical: './' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FBDAD4',
  width: 'device-width',
  initialScale: 1,
}

const gtagInline = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-17408220155');
function gtag_report_conversion(url) {
  var callback = function () {
    if (typeof(url) != 'undefined') {
      window.location = url;
    }
  };
  gtag('event', 'conversion', {
      'send_to': 'AW-17408220155/vlzfCK6Ewb0dEPu38exA',
      'event_callback': callback
  });
  return false;
}
`

// מחיל את העדפות הנגישות השמורות לפני הציור הראשון, כדי למנוע הבהוב
const a11yInline = `try{var p=JSON.parse(localStorage.getItem('a11yPrefs')||'{}'),c=document.documentElement.classList;for(var k in p){var v=Number(p[k]);if(/^[a-z]+$/.test(k)&&v>0&&v<10)c.add('a11y-'+k+'-'+v)}}catch(e){}`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="he" dir="rtl" suppressHydrationWarning className={`${assistant.variable} ${cormorant.variable} bg-background`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: gtagInline }} />
        <script dangerouslySetInnerHTML={{ __html: a11yInline }} />
      </head>
      <body className="antialiased font-sans">
        <Suspense fallback={null}>
          <NavigationTracker />
        </Suspense>
        {children}
        <FloatingWhatsApp />
        <AccessibilityWidget />
        <WhatsAppConversion />
        <Script src="https://www.googletagmanager.com/gtag/js?id=AW-17408220155" strategy="lazyOnload" />
      </body>
    </html>
  )
}
