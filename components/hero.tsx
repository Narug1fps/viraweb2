import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Zap } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">Gateway de pagamento cripto + PIX</span>
          </div>

          <h1 className="mb-8 text-4xl font-bold tracking-tight text-balance md:text-6xl lg:text-7xl">
            Aceite pagamentos em <span className="text-primary">criptomoedas</span> e{" "}
            <span style={{ color: "#FFD400" }}>PIX</span>
          </h1>

          <p className="mb-12 text-lg text-muted-foreground text-pretty md:text-xl leading-relaxed max-w-2xl mx-auto">
            A plataforma completa para receber pagamentos em Bitcoin, USDT, Ethereum e PIX. Integração simples, taxas
            baixas e conversão automática.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/signup">
                Começar Agora
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent" asChild>
              <Link href="/docs">Ver Documentação</Link>
            </Button>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-6 md:gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              <span>Seguro e Confiável</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary" />
              <span>Integração em 5 minutos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl" />
      </div>
    </section>
  )
}
