'use client'

// כפתור שפותח את תפריט הנגישות מתוך עמוד הצהרת הנגישות
export default function OpenAccessibilityButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('open-a11y'))}
      className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
    >
      פתיחת תפריט הנגישות
    </button>
  )
}
