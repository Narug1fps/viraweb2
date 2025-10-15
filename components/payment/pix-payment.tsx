"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Copy, QrCode, CheckCircle2, Clock } from "lucide-react"

export function PixPayment() {
  const [copied, setCopied] = useState(false)

  const pixCode =
    "00020126580014br.gov.bcb.pix0136a629532e-7693-4846-852d-1bbff6b2f8cd520400005303986540510.005802BR5913Fulano de Tal6008BRASILIA62070503***63041D3D"

  const handleCopy = () => {
    navigator.clipboard.writeText(pixCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pagamento via PIX</CardTitle>
        <CardDescription>Use o QR Code ou copie o código PIX</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="pix-amount">Valor em BRL</Label>
          <Input id="pix-amount" type="number" placeholder="0.00" defaultValue="1000.00" />
        </div>

        <div className="border border-border rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-center p-8 bg-background border border-border rounded-lg">
            <div className="w-64 h-64 bg-muted rounded-lg flex items-center justify-center">
              <QrCode className="h-32 w-32 text-muted-foreground" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Código PIX Copia e Cola</Label>
            <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
              <code className="flex-1 text-xs break-all">{pixCode}</code>
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                {copied ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 flex items-start gap-3">
          <Clock className="h-5 w-5 text-accent-foreground mt-0.5" />
          <div>
            <p className="font-semibold text-sm mb-1">Pagamento Instantâneo</p>
            <p className="text-sm text-muted-foreground">
              O pagamento será confirmado automaticamente em até 10 segundos após a transferência.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Como pagar:</h4>
          <ol className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="font-semibold text-foreground">1.</span>
              <span>Abra o app do seu banco</span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold text-foreground">2.</span>
              <span>Escolha pagar via PIX</span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold text-foreground">3.</span>
              <span>Escaneie o QR Code ou cole o código</span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold text-foreground">4.</span>
              <span>Confirme o pagamento</span>
            </li>
          </ol>
        </div>

        <Button className="w-full" size="lg">
          Aguardando Pagamento
        </Button>
      </CardContent>
    </Card>
  )
}
