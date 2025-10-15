"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, Copy, Check, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function CreateCheckoutPage() {
  const [checkoutName, setCheckoutName] = useState("")
  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("")
  const [acceptCrypto, setAcceptCrypto] = useState(true)
  const [acceptPix, setAcceptPix] = useState(true)
  const [copied, setCopied] = useState(false)
  const [checkoutCreated, setCheckoutCreated] = useState(false)

  const checkoutId = "ck_" + Math.random().toString(36).substr(2, 9)
  const checkoutUrl = `https://viraweb.com/c/${checkoutId}`
  const embedCode = `<iframe src="${checkoutUrl}" width="100%" height="600" frameborder="0"></iframe>`

  const handleCreateCheckout = () => {
    setCheckoutCreated(true)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <DashboardHeader />
      <main className="container py-8">
        <div className="mb-6">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar ao Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl font-bold mb-2">Criar Checkout</h1>
          <p className="text-muted-foreground">Configure seu checkout personalizado para receber pagamentos</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Formulário de Configuração */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Informações do Checkout</CardTitle>
                <CardDescription>Configure os detalhes do seu checkout</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome do Produto/Serviço</Label>
                  <Input
                    id="name"
                    placeholder="Ex: Plano Premium Mensal"
                    value={checkoutName}
                    onChange={(e) => setCheckoutName(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea
                    id="description"
                    placeholder="Descreva o que o cliente está comprando..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Valor (R$)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Métodos de Pagamento</CardTitle>
                <CardDescription>Escolha quais métodos aceitar</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="crypto">Criptomoedas</Label>
                    <p className="text-sm text-muted-foreground">Bitcoin, USDT, Ethereum</p>
                  </div>
                  <Switch id="crypto" checked={acceptCrypto} onCheckedChange={setAcceptCrypto} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="pix">PIX</Label>
                    <p className="text-sm text-muted-foreground">Pagamento instantâneo</p>
                  </div>
                  <Switch id="pix" checked={acceptPix} onCheckedChange={setAcceptPix} />
                </div>
              </CardContent>
            </Card>

            {!checkoutCreated ? (
              <Button onClick={handleCreateCheckout} className="w-full" size="lg" disabled={!checkoutName || !amount}>
                Criar Checkout
              </Button>
            ) : (
              <Card className="border-primary">
                <CardHeader>
                  <CardTitle className="text-primary">Checkout Criado com Sucesso!</CardTitle>
                  <CardDescription>Use o link ou código abaixo para compartilhar</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Link do Checkout</Label>
                    <div className="flex gap-2">
                      <Input value={checkoutUrl} readOnly />
                      <Button variant="outline" size="icon" onClick={() => copyToClipboard(checkoutUrl)}>
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                      <Button variant="outline" size="icon" asChild>
                        <a href={checkoutUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Código de Incorporação</Label>
                    <div className="flex gap-2">
                      <Textarea value={embedCode} readOnly rows={3} className="font-mono text-xs" />
                      <Button variant="outline" size="icon" onClick={() => copyToClipboard(embedCode)}>
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Preview do Checkout */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Preview do Checkout</CardTitle>
                <CardDescription>Veja como ficará para seus clientes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg p-6 space-y-6 bg-background">
                  <div className="text-center space-y-2">
                    <h3 className="text-2xl font-bold">{checkoutName || "Nome do Produto"}</h3>
                    <p className="text-muted-foreground">{description || "Descrição do produto ou serviço"}</p>
                  </div>

                  <div className="text-center py-4 border-y">
                    <div className="text-4xl font-bold">
                      R$ {amount ? Number.parseFloat(amount).toFixed(2) : "0,00"}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm font-medium">Métodos de Pagamento Aceitos:</p>
                    <div className="space-y-2">
                      {acceptCrypto && (
                        <div className="flex items-center gap-2 p-3 border rounded-lg">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-xs font-bold">₿</span>
                          </div>
                          <span className="text-sm">Criptomoedas</span>
                        </div>
                      )}
                      {acceptPix && (
                        <div className="flex items-center gap-2 p-3 border rounded-lg">
                          <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center">
                            <span className="text-xs font-bold">PIX</span>
                          </div>
                          <span className="text-sm">PIX</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <Button className="w-full" size="lg" disabled={!checkoutName || !amount}>
                    Pagar Agora
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">Pagamento seguro processado por ViraWeb</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
