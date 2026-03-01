"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Repeat,
  ArrowDownUp,
  TrendingUp,
  Clock,
  CheckCircle2,
  Zap,
  Shield
} from "lucide-react";
import { useState } from "react";

export function ExchangePage() {
  const [fromAmount, setFromAmount] = useState("100");
  const [toAmount, setToAmount] = useState("90.50");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");

  const exchangeRates = [
    { pair: "USD/EUR", rate: "0.9050", change: "+0.15%", trend: "up" },
    { pair: "BTC/USD", rate: "42,580", change: "+2.45%", trend: "up" },
    { pair: "ETH/USD", rate: "2,245", change: "-0.85%", trend: "down" },
    { pair: "XAF/USD", rate: "0.0017", change: "+0.05%", trend: "up" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Échange de devises</h1>
        <p className="text-sm text-muted-foreground">Taux en temps réel · Blockchain</p>
      </div>

      {/* Exchange Card */}
      <Card className="p-6 shadow-lg">
        <div className="space-y-6">
          {/* From Currency */}
          <div>
            <Label className="text-sm text-muted-foreground mb-2">Vous envoyez</Label>
            <div className="flex gap-3">
              <div className="flex-1">
                <Input 
                  type="number" 
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  className="text-2xl font-bold h-14"
                />
              </div>
              <select className="w-32 px-4 border rounded-lg font-semibold bg-background">
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="BTC">BTC</option>
                <option value="ETH">ETH</option>
                <option value="XAF">XAF</option>
              </select>
            </div>
            <div className="text-sm text-muted-foreground mt-2">
              Solde disponible: $8,245.50
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center">
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full shadow-md hover:bg-primary hover:text-white"
            >
              <ArrowDownUp className="w-5 h-5" />
            </Button>
          </div>

          {/* To Currency */}
          <div>
            <Label className="text-sm text-muted-foreground mb-2">Vous recevez</Label>
            <div className="flex gap-3">
              <div className="flex-1">
                <Input 
                  type="number" 
                  value={toAmount}
                  readOnly
                  className="text-2xl font-bold h-14 bg-muted/30"
                />
              </div>
              <select className="w-32 px-4 border rounded-lg font-semibold bg-background">
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
                <option value="BTC">BTC</option>
                <option value="ETH">ETH</option>
                <option value="XAF">XAF</option>
              </select>
            </div>
            <div className="text-sm text-muted-foreground mt-2">
              Taux: 1 USD = 0.9050 EUR
            </div>
          </div>

          {/* Exchange Info */}
          <Card className="p-4 bg-muted/30">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Taux de change</span>
                <span className="font-medium">1 USD = 0.9050 EUR</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Frais</span>
                <span className="font-medium text-green-600">Gratuit</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Temps estimé</span>
                <span className="font-medium flex items-center gap-1">
                  <Zap className="w-3 h-3 text-yellow-500" />
                  Instantané
                </span>
              </div>
            </div>
          </Card>

          {/* Security Badge */}
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4 text-primary" />
            <span>Transaction sécurisée par blockchain</span>
          </div>

          {/* Exchange Button */}
          <Button className="w-full h-12 text-base bg-gradient-to-r from-primary to-secondary hover:opacity-90">
            <Repeat className="w-5 h-5 mr-2" />
            Échanger maintenant
          </Button>
        </div>
      </Card>

      {/* Live Exchange Rates */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Taux en direct</h2>
          <Badge variant="secondary" className="gap-1">
            <Clock className="w-3 h-3" />
            Mis à jour
          </Badge>
        </div>
        <div className="space-y-3">
          {exchangeRates.map((rate) => (
            <Card key={rate.pair} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{rate.pair}</div>
                  <div className="text-2xl font-bold mt-1">{rate.rate}</div>
                </div>
                <div className="text-right">
                  <Badge 
                    variant={rate.trend === "up" ? "secondary" : "outline"}
                    className={rate.trend === "up" ? "text-green-600" : "text-red-600"}
                  >
                    {rate.change}
                  </Badge>
                  <TrendingUp className={`w-5 h-5 mt-2 ${rate.trend === "up" ? "text-green-600" : "text-red-600 rotate-180"}`} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Blockchain Notice */}
      <Card className="p-4 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
          <div className="text-sm">
            <span className="font-medium">Powered by Blockchain</span>
            <span className="text-muted-foreground"> · Transactions vérifiables et transparentes</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
