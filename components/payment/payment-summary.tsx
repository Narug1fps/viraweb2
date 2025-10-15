import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Shield, Zap, Lock } from "lucide-react"

export function PaymentSummary() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Resumo do Pagamento</CardTitle>
          <CardDescription>Detalhes da transação</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Produto</span>
              <span className="font-medium">Plano Premium</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">R$ 1.000,00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Taxa de processamento</span>
              <span className="font-medium">R$ 25,00</span>
            </div>
          </div>

          <Separator />

          <div className="flex justify-between">
            <span className="font-semibold">Total</span>
            <span className="text-2xl font-bold">R$ 1.025,00</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Segurança Garantida</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Shield className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">Criptografia SSL</p>
              <p className="text-xs text-muted-foreground">Seus dados estão protegidos</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Zap className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">Processamento Rápido</p>
              <p className="text-xs text-muted-foreground">Confirmação em minutos</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Lock className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">100% Seguro</p>
              <p className="text-xs text-muted-foreground">Conformidade PCI-DSS</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
