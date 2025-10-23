"use client"

export function StatsSection() {
  const stats = [
    { value: "10k+", label: "Tasks managed" },
    { value: "99.9%", label: "Uptime last year" },
    { value: "2x", label: "Productivity boost" },
  ]
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-6 text-center">
        {stats.map((s, i) => (
          <div key={i} className="rounded-xl border border-border bg-card/70 backdrop-blur p-6">
            <div className="text-3xl font-bold tracking-tight">{s.value}</div>
            <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
