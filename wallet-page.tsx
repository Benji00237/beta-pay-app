"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  ChevronRight,
  Bitcoin,
  DollarSign,
  Euro,
  Lock,
  Eye,
  EyeOff
} from "lucide-react";
import { useState } from "react";

export function WalletPage() {
  const [showBalances, setShowBalances] = useState(true);

  const currencies = [
    { name: "USD", symbol: "$", balance: "8,245.50", change: "+2.5%", color: "bg-primary" },
    { name: "EUR", symbol: "€", balance: "2,150.00", change: "+1.2%", color: "bg-secondary" },
    { name: "BTC", symbol: "₿", balance: "0.245", change: "+5.8%", color: "bg-accent" },
    { name: "ETH", symbol: "Ξ", balance: "2.45", change: "+3.2%", color: "bg-chart-3" },
    { name: "XAF", symbol: "FCFA", balance: "1,250,000", change: "+0.5%", color: "bg-chart-4" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Mon Portefeuille</h1>
          <p className="text-sm text-muted-foreground">Gérez toutes vos devises</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setShowBalances(!showBalances)}
        >
          {showBalances ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
        </Button>
      </div>

      {/* Total Balance */}
      <Card className="p-6 bg-gradient-to-br from-primary via-primary/90 to-secondary text-white shadow-xl">
        <div className="flex items-center gap-2 mb-2">
          <Wallet className="w-5 h-5 opacity-90" />
          <span className="text-sm opacity-90">Valeur totale</span>
        </div>
        <div className="text-4xl font-bold mb-1">
          {showBalances ? "$12,458.50" : "••••••"}
        </div>
        <div className="flex items-center gap-2 text-sm opacity-90">
          <span>≈ €11,250.00</span>
          <span>·</span>
          <span className="text-green-200">+2.5% ce mois</span>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-3">
        <Button className="h-auto py-4 flex-col gap-2">
          <Plus className="w-5 h-5" />
          <span className="text-xs">Ajouter</span>
        </Button>
        <Button variant="outline" className="h-auto py-4 flex-col gap-2">
          <ArrowUpRight className="w-5 h-5" />
          <span className="text-xs">Envoyer</span>
        </Button>
        <Button variant="outline" className="h-auto py-4 flex-col gap-2">
          <ArrowDownLeft className="w-5 h-5" />
          <span className="text-xs">Recevoir</span>
        </Button>
      </div>

      {/* Currency List */}
      <div>
        <h2 className="font-semibold mb-4">Vos devises</h2>
        <div className="space-y-3">
          {currencies.map((currency) => (
            <Card key={currency.name} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <div className={`w-12 h-12 ${currency.color} rounded-xl flex items-center justify-center text-white font-bold shadow-sm`}>
                    {currency.symbol}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold flex items-center gap-2">
                      {currency.name}
                      {currency.name === "BTC" && (
                        <Badge variant="secondary" className="text-xs">Blockchain</Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {showBalances ? currency.balance : "••••••"}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-green-600 dark:text-green-400 font-medium">
                    {currency.change}
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Security Notice */}
      <Card className="p-4 bg-muted/50 border-dashed">
        <div className="flex items-center gap-3">
          <Lock className="w-5 h-5 text-primary" />
          <div className="flex-1">
            <div className="text-sm font-medium">Sécurité activée</div>
            <div className="text-xs text-muted-foreground">
              Toutes les transactions sont cryptées et surveillées
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
