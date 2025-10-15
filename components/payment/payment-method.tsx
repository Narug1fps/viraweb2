"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bitcoin, DollarSign, Check } from "lucide-react"

interface PaymentMethodProps {
  selectedMethod: "crypto" | "pix" | null
  onSelectMethod: (method: "crypto" | "pix") => void
}

export function PaymentMethod({ selectedMethod, onSelectMethod }: PaymentMethodProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Método de Pagamento</CardTitle>
        <CardDescription>Selecione como deseja receber o pagamento</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        <button
          onClick={() => onSelectMethod("crypto")}
          className={`relative flex flex-col items-center gap-3 p-6 border-2 rounded-lg transition-all hover:border-primary ${
            selectedMethod === "crypto" ? "border-primary bg-primary/5" : "border-border"
          }`}
        >
          {selectedMethod === "crypto" && (
            <div className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
              <Check className="h-3 w-3 text-primary-foreground" />
            </div>
          )}
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Bitcoin className="h-6 w-6 text-primary" />
          </div>
          <div className="text-center">
            <h3 className="font-semibold">Criptomoeda</h3>
            <p className="text-sm text-muted-foreground mt-1">Bitcoin, USDT, Ethereum</p>
          </div>
        </button>

        <button
          onClick={() => onSelectMethod("pix")}
          className={`relative flex flex-col items-center gap-3 p-6 border-2 rounded-lg transition-all hover:border-primary ${
            selectedMethod === "pix" ? "border-primary bg-primary/5" : "border-border"
          }`}
        >
          {selectedMethod === "pix" && (
            <div className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
              <Check className="h-3 w-3 text-primary-foreground" />
            </div>
          )}
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
            <DollarSign className="h-6 w-6 text-accent-foreground" />
          </div>
          <div className="text-center">
            <h3 className="font-semibold">PIX</h3>
            <p className="text-sm text-muted-foreground mt-1">Pagamento instantâneo</p>
          </div>
        </button>
      </CardContent>
    </Card>
  )
}
