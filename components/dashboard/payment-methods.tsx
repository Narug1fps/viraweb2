import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bitcoin, DollarSign } from "lucide-react"

export function PaymentMethods() {
  const methods = [
    {
      name: "Bitcoin",
      icon: Bitcoin,
      percentage: 45,
      amount: "R$ 20.354,35",
      color: "bg-primary",
    },
    {
      name: "USDT",
      icon: Bitcoin,
      percentage: 18,
      amount: "R$ 8.141,74",
      color: "bg-green-500",
    },
    {
      name: "Ethereum",
      icon: Bitcoin,
      percentage: 12,
      amount: "R$ 5.427,82",
      color: "bg-purple-500",
    },
    {
      name: "PIX",
      icon: DollarSign,
      percentage: 25,
      amount: "R$ 11.307,98",
      color: "bg-accent",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Métodos de Pagamento</CardTitle>
        <CardDescription>Distribuição por tipo de pagamento</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {methods.map((method) => {
          const Icon = method.icon
          return (
            <div key={method.name} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{method.name}</span>
                </div>
                <span className="text-muted-foreground">{method.percentage}%</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div className={`h-full ${method.color}`} style={{ width: `${method.percentage}%` }} />
                </div>
                <span className="text-sm font-medium min-w-[100px] text-right">{method.amount}</span>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
