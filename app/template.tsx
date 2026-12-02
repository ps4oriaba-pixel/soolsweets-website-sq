// מעבר רך בין עמודים: התוכן מופיע בהדרגה במקום להבהב.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-fade-in">{children}</div>
}
