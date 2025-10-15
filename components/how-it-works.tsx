import { Card } from "@/components/ui/card"

export function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Crie sua conta",
      description: "Cadastre-se gratuitamente e configure sua conta em menos de 5 minutos.",
    },
    {
      step: "02",
      title: "Integre a API",
      description: "Use nossa documentação completa e SDKs para integrar em seu site ou app.",
    },
    {
      step: "03",
      title: "Comece a receber",
      description: "Aceite pagamentos em cripto e PIX com conversão automática para sua moeda preferida.",
    },
  ]

  return (
    <section id="how-it-works" className="bg-muted/30 py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl mb-4">Como funciona</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Comece a aceitar pagamentos em criptomoedas e PIX em três passos simples.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((item, index) => (
            <Card key={index} className="relative p-8 text-center">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                {item.step}
              </div>
              <h3 className="mb-3 text-xl font-semibold text-card-foreground">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
