import { Card } from "@/components/ui/card"
import { Bitcoin, Banknote, Shield, Zap, BarChart3, Globe } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Bitcoin,
      title: "Múltiplas Criptomoedas",
      description: "Aceite Bitcoin, USDT, Ethereum e outras principais criptomoedas com conversão automática.",
    },
    {
      icon: Banknote,
      title: "Integração PIX",
      description: "Receba pagamentos via PIX com confirmação instantânea e liquidação em tempo real.",
    },
    {
      icon: Shield,
      title: "Segurança Máxima",
      description: "Criptografia de ponta a ponta, autenticação 2FA e conformidade com regulamentações.",
    },
    {
      icon: Zap,
      title: "Processamento Rápido",
      description: "Confirmações em segundos para PIX e minutos para cripto. Sem atrasos.",
    },
    {
      icon: BarChart3,
      title: "Dashboard Completo",
      description: "Acompanhe todas as transações, relatórios detalhados e análises em tempo real.",
    },
    {
      icon: Globe,
      title: "API Simples",
      description: "Integre em minutos com nossa API RESTful e SDKs para todas as linguagens.",
    },
  ]

  return (
    <section id="features" className="scroll-mt-16">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center mb-16 md:mb-20">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl mb-6">
            Tudo que você precisa para aceitar pagamentos
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Uma plataforma completa com todas as ferramentas para gerenciar seus pagamentos em cripto e PIX.
          </p>
        </div>

        <div className="grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="p-8 hover:shadow-lg transition-shadow">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-card-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
