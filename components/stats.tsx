export function Stats() {
  const stats = [
    { value: "R$ 50M+", label: "Processado mensalmente" },
    { value: "10k+", label: "Transações por dia" },
    { value: "99.9%", label: "Uptime garantido" },
    { value: "1.5%", label: "Taxa competitiva" },
  ]

  return (
    <section className="border-y border-border bg-muted/30 py-16 md:py-20">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-foreground md:text-4xl">{stat.value}</div>
              <div className="mt-3 text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
