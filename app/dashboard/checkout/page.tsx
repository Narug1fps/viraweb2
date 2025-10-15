import { DashboardHeader } from "@/components/dashboard/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, ExternalLink, Copy, MoreVertical, Trash2, Edit } from "lucide-react"
import Link from "next/link"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function CheckoutsPage() {
  const checkouts = [
    {
      id: "ck_abc123",
      name: "Plano Premium Mensal",
      amount: 99.9,
      status: "active",
      payments: 45,
      revenue: 4495.5,
      createdAt: "2024-01-15",
    },
    {
      id: "ck_def456",
      name: "Consultoria Individual",
      amount: 299.0,
      status: "active",
      payments: 12,
      revenue: 3588.0,
      createdAt: "2024-01-10",
    },
    {
      id: "ck_ghi789",
      name: "Curso Online",
      amount: 497.0,
      status: "inactive",
      payments: 8,
      revenue: 3976.0,
      createdAt: "2024-01-05",
    },
  ]

  return (
    <div className="min-h-screen bg-muted/30">
      <DashboardHeader />
      <main className="container py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Meus Checkouts</h1>
            <p className="text-muted-foreground">Gerencie seus checkouts de pagamento</p>
          </div>
          <Link href="/dashboard/checkout/create">
            <Button size="lg">
              <Plus className="mr-2 h-4 w-4" />
              Criar Checkout
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {checkouts.map((checkout) => (
            <Card key={checkout.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{checkout.name}</CardTitle>
                    <CardDescription>ID: {checkout.id}</CardDescription>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Editar
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Copy className="mr-2 h-4 w-4" />
                        Copiar Link
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Excluir
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">R$ {checkout.amount.toFixed(2)}</span>
                  <Badge variant={checkout.status === "active" ? "default" : "secondary"}>
                    {checkout.status === "active" ? "Ativo" : "Inativo"}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <p className="text-sm text-muted-foreground">Pagamentos</p>
                    <p className="text-lg font-semibold">{checkout.payments}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Receita</p>
                    <p className="text-lg font-semibold">R$ {checkout.revenue.toFixed(2)}</p>
                  </div>
                </div>

                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <a href={`https://viraweb.com/c/${checkout.id}`} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Ver Checkout
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
