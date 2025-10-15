"use client"

import { useState } from "react"
import { PaymentHeader } from "@/components/payment/header"
import { PaymentMethod } from "@/components/payment/payment-method"
import { CryptoPayment } from "@/components/payment/crypto-payment"
import { PixPayment } from "@/components/payment/pix-payment"
import { PaymentSummary } from "@/components/payment/payment-summary"

export default function PaymentPage() {
  const [selectedMethod, setSelectedMethod] = useState<"crypto" | "pix" | null>(null)

  return (
    <div className="min-h-screen bg-muted/30">
      <PaymentHeader />
      <main className="container py-8 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Processar Pagamento</h1>
          <p className="text-muted-foreground">Escolha o método de pagamento e complete a transação</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <PaymentMethod selectedMethod={selectedMethod} onSelectMethod={setSelectedMethod} />

            {selectedMethod === "crypto" && <CryptoPayment />}
            {selectedMethod === "pix" && <PixPayment />}
          </div>

          <div className="lg:col-span-1">
            <PaymentSummary />
          </div>
        </div>
      </main>
    </div>
  )
}
