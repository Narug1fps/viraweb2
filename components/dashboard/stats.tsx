import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownRight, DollarSign, TrendingUp, Wallet, CreditCard } from "lucide-react"

export function DashboardStats() {
  const stats = [
    {
      title: "Receita Total",
      value: "R$ 45.231,89",
      change: "+20.1%",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "Transações",
      value: "1.234",
      change: "+12.5%",
      trend: "up",
      icon: TrendingUp,
    },
    {
      title: "Em Cripto",
      value: "R$ 28.450,00",
      change: "+8.2%",
      trend: "up",
      icon: Wallet,
    },
    {
      title: "Em PIX",
      value: "R$ 16.781,89",
      change: "-3.1%",
      trend: "down",
      icon: CreditCard,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                {stat.trend === "up" ? (
                  <ArrowUpRight className="h-3 w-3 text-green-500" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 text-red-500" />
                )}
                <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>{stat.change}</span>
                <span>vs. mês anterior</span>
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
