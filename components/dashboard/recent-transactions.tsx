import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bitcoin, DollarSign } from "lucide-react"

export function RecentTransactions() {
  const transactions = [
    {
      id: "TXN-001",
      type: "crypto",
      currency: "BTC",
      amount: "R$ 5.420,00",
      status: "completed",
      date: "Há 2 horas",
      customer: "Maria Santos",
    },
    {
      id: "TXN-002",
      type: "pix",
      currency: "BRL",
      amount: "R$ 1.250,00",
      status: "completed",
      date: "Há 4 horas",
      customer: "Carlos Oliveira",
    },
    {
      id: "TXN-003",
      type: "crypto",
      currency: "USDT",
      amount: "R$ 3.890,00",
      status: "pending",
      date: "Há 6 horas",
      customer: "Ana Costa",
    },
    {
      id: "TXN-004",
      type: "pix",
      currency: "BRL",
      amount: "R$ 890,00",
      status: "completed",
      date: "Há 8 horas",
      customer: "Pedro Lima",
    },
    {
      id: "TXN-005",
      type: "crypto",
      currency: "ETH",
      amount: "R$ 7.200,00",
      status: "completed",
      date: "Há 10 horas",
      customer: "Julia Ferreira",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transações Recentes</CardTitle>
        <CardDescription>Últimas transações processadas na plataforma</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    transaction.type === "crypto" ? "bg-primary/10" : "bg-accent/10"
                  }`}
                >
                  {transaction.type === "crypto" ? (
                    <Bitcoin className="h-5 w-5 text-primary" />
                  ) : (
                    <DollarSign className="h-5 w-5 text-accent-foreground" />
                  )}
                </div>
                <div>
                  <p className="font-medium">{transaction.customer}</p>
                  <p className="text-sm text-muted-foreground">
                    {transaction.id} • {transaction.currency}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">{transaction.amount}</p>
                <div className="flex items-center gap-2 justify-end mt-1">
                  <Badge variant={transaction.status === "completed" ? "default" : "secondary"} className="text-xs">
                    {transaction.status === "completed" ? "Concluído" : "Pendente"}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{transaction.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
