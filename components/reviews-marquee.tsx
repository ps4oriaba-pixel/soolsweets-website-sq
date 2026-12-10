import { GOOGLE_REVIEWS_URL, visibleReviews } from '@/lib/reviews'

function Stars() {
  return (
    <div className="flex gap-0.5" role="img" aria-label="5 כוכבים מתוך 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-4 w-4 text-[#F4B400]" fill="currentColor" aria-hidden="true">
          <path d="M12 2.5l2.94 5.96 6.58.96-4.76 4.64 1.12 6.55L12 17.52l-5.88 3.09 1.12-6.55L2.5 9.42l6.58-.96L12 2.5z" />
        </svg>
      ))}
    </div>
  )
}

// ביקורות לקוחות מגוגל: כרטיסים לבנים מוטים מעט לצדדים, שנעים לבד ועוצרים בנגיעה או במעבר עכבר.
export default function ReviewsMarquee() {
  const count = visibleReviews.length
  if (count === 0) return null
  const duration = Math.max(40, count * 7)

  return (
    <section className="pt-6 pb-16 md:pb-20" aria-labelledby="reviews-heading">
      <div className="text-center px-6 mb-8 md:mb-10">
        <p className="text-brand font-medium tracking-widest uppercase text-base mb-2">
          ביקורות מגוגל
        </p>
        <h2 id="reviews-heading" className="font-serif text-3xl md:text-4xl font-bold text-foreground">
          מה לקוחות כותבים עלינו
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
      </div>

      <div className="marquee overflow-hidden py-6" dir="ltr">
        <div className="marquee-track flex w-max" style={{ animationDuration: `${duration}s`, animationDirection: "reverse" }}>
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className="flex shrink-0 items-start list-none m-0 p-0"
              aria-hidden={copy === 1 ? true : undefined}
            >
              {visibleReviews.map((review, i) => (
                <li
                  key={review.name + i}
                  className="mr-5 shrink-0"
                  style={{ transform: `rotate(${i % 2 === 0 ? -1.6 : 1.6}deg) translateY(${i % 2 === 0 ? 8 : -8}px)` }}
                >
                  <figure
                    dir="rtl"
                    className="flex w-72 sm:w-80 flex-col gap-3 rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5"
                  >
                    <Stars />
                    <blockquote className="line-clamp-[9] text-[15px] leading-relaxed text-foreground">
                      ״{review.text}״
                    </blockquote>
                    <figcaption className="text-sm font-bold text-brand">{review.name}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {GOOGLE_REVIEWS_URL && (
        <div className="mt-6 text-center px-6">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border-2 border-primary px-6 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            לכל הביקורות ב-Google
          </a>
        </div>
      )}
    </section>
  )
}
