import type { ReactNode } from 'react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import Breadcrumb from '@/components/breadcrumb'
import { BackButton } from '@/components/back-button'

// תבנית משותפת לעמודי מידע משפטי (פרטיות, נגישות): כותרת, תאריך עדכון ותוכן קריא
export default function LegalPage({
  title,
  intro,
  updated,
  children,
}: {
  title: string
  intro?: string
  updated: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main" className="flex-1 pt-20">
        <Breadcrumb items={[{ label: title }]} />
        <section className="relative bg-secondary py-12 px-6">
          <div className="absolute right-4 top-4 z-20">
            <BackButton variant="icon" />
          </div>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground text-balance">{title}</h1>
            {intro && <p className="mt-4 text-lg text-foreground leading-relaxed">{intro}</p>}
            <p className="mt-3 text-sm text-foreground">עודכן לאחרונה: {updated}</p>
          </div>
        </section>
        <article className="legal-content max-w-3xl mx-auto px-6 py-12 text-base md:text-lg leading-relaxed text-foreground">
          {children}
        </article>
      </main>
      <Footer />
    </div>
  )
}
