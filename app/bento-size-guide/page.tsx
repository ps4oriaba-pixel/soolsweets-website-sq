import Link from 'next/link'
import { BackButton } from '@/components/back-button'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'
import { getWhatsAppMessage } from '@/lib/whatsapp-messages'
import Breadcrumb from '@/components/breadcrumb'

export const metadata = {
  title: 'טבלת גדלי עוגות בנטו | SoolSweets',
  description:
    'טבלת גדלי עוגות בנטו – בחרו את הגודל המושלם לאירוע אינטימי שלכם.',
}

interface SizeRow {
  servings: string
  size: string
}

const rows: SizeRow[] = [
  {
    servings: '2 אנשים',
    size: 'קוטר 10 / גובה 7 (קופסת T.A)',
  },
  {
    servings: '2-3 אנשים',
    size: 'קוטר 10 / גובה 8-10 (קופסא שקופה)',
  },
]

export default function BentoSizeGuidePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: 'עוגות מעוצבות', href: '/category/cakes' }, { label: 'עוגות בנטו', href: '/gallery/bento-cakes' }, { label: 'מדריך גדלים' }]} />

        {/* Header */}
        <section className="relative bg-secondary py-14 px-6">
          {/* כפתור חזור – כמו בשאר העמודים */}
          <div className="absolute right-4 top-4 z-20">
            <BackButton variant="icon" />
          </div>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-brand font-medium tracking-widest uppercase text-sm mb-3">
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground text-balance mb-4">
              מדריך לבחירת גודל העוגה
            </h1>
            <p className="text-lg text-foreground/70 leading-relaxed">
            </p>
          </div>
        </section>

        <section className="max-w-lg mx-auto px-6 py-14">
          <div className="w-full rounded-2xl border border-border shadow-sm overflow-hidden">
            <table className="w-full table-fixed text-right border-collapse bg-card text-xs sm:text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-3 py-3 font-semibold text-sm whitespace-normal break-words">
                    כמות אנשים
                  </th>
                  <th className="px-3 py-3 font-semibold text-sm whitespace-normal break-words">
                    גודל עוגה
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row.servings}
                    className={i % 2 === 0 ? 'bg-card' : 'bg-muted/40'}
                  >
                    <td className="px-3 py-3 font-bold text-foreground whitespace-normal break-words align-top border-t border-border">
                      {row.servings}
                    </td>
                    <td className="px-3 py-3 font-semibold text-brand whitespace-normal break-words align-top border-t border-border">
                      {row.size}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-center text-base text-muted-foreground mt-6 leading-relaxed">
          </p>

          <p className="text-center text-sm text-muted-foreground mt-4 leading-relaxed">
            <span className="text-brand font-semibold">*</span> כל הגדלים המוצעים מתאימים לעוגה עגולה.
          </p>
        </section>

        {/* CTA */}
        <section className="bg-accent py-14 px-6">
          <div className="max-w-xl mx-auto text-center flex flex-col items-center gap-5">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-background text-balance">
              מוכנים להזמין?
            </h2>
            <p className="text-background/75 leading-relaxed text-sm md:text-base">
              בחרו את הגודל ותעדכנו אותי בוואטסאפ. נתחיל לתכנן ביחד.
            </p>
            <WhatsAppButton message={getWhatsAppMessage('/bento-size-guide')} />
            <Link
              href="/gallery/bento-cakes"
              className="text-sm font-semibold text-background/80 hover:text-background transition-colors underline underline-offset-4"
            >
              חזרה לעוגות בנטו
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
