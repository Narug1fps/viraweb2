import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Download, FileText, ShoppingCart } from "lucide-react"
import Link from "next/link"

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ações Rápidas</CardTitle>
        <CardDescription>Acesso rápido às principais funcionalidades</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3">
        <Button variant="outline" className="h-auto flex-col gap-2 py-4 bg-transparent" asChild>
          <Link href="/dashboard/checkout/create">
            <ShoppingCart className="h-5 w-5" />
            <span className="text-xs">Criar Checkout</span>
          </Link>
        </Button>
        <Button variant="outline" className="h-auto flex-col gap-2 py-4 bg-transparent">
          <Plus className="h-5 w-5" />
          <span className="text-xs">Novo Pagamento</span>
        </Button>
        <Button variant="outline" className="h-auto flex-col gap-2 py-4 bg-transparent">
          <Download className="h-5 w-5" />
          <span className="text-xs">Exportar</span>
        </Button>
        <Button variant="outline" className="h-auto flex-col gap-2 py-4 bg-transparent">
          <FileText className="h-5 w-5" />
          <span className="text-xs">Relatórios</span>
        </Button>
      </CardContent>
    </Card>
  )
}
