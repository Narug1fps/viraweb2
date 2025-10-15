"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Copy, QrCode, CheckCircle2 } from "lucide-react"

export function CryptoPayment() {
  const [selectedCrypto, setSelectedCrypto] = useState("BTC")
  const [copied, setCopied] = useState(false)

  const walletAddress = "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh"

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pagamento em Criptomoeda</CardTitle>
        <CardDescription>Configure os detalhes do pagamento em cripto</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="crypto">Selecione a Criptomoeda</Label>
          <Select value={selectedCrypto} onValueChange={setSelectedCrypto}>
            <SelectTrigger id="crypto">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="BTC">Bitcoin (BTC)</SelectItem>
              <SelectItem value="USDT">Tether (USDT)</SelectItem>
              <SelectItem value="ETH">Ethereum (ETH)</SelectItem>
              <SelectItem value="BNB">Binance Coin (BNB)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="amount">Valor em BRL</Label>
          <Input id="amount" type="number" placeholder="0.00" defaultValue="1000.00" />
          <p className="text-sm text-muted-foreground">≈ 0.00234 {selectedCrypto}</p>
        </div>

        <div className="border border-border rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Endereço da Carteira</h4>
            <Button variant="outline" size="sm">
              <QrCode className="h-4 w-4 mr-2" />
              QR Code
            </Button>
          </div>

          <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
            <code className="flex-1 text-sm break-all">{walletAddress}</code>
            <Button variant="ghost" size="sm" onClick={handleCopy}>
              {copied ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>

          <div className="flex items-center justify-center p-8 bg-background border border-border rounded-lg">
            <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
              <QrCode className="h-24 w-24 text-muted-foreground" />
            </div>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <p className="text-sm text-foreground">
            <strong>Importante:</strong> Envie apenas {selectedCrypto} para este endereço. Enviar outras moedas pode
            resultar em perda permanente.
          </p>
        </div>

        <Button className="w-full" size="lg">
          Confirmar Pagamento
        </Button>
      </CardContent>
    </Card>
  )
}
