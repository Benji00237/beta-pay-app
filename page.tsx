"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Repeat, 
  QrCode,
  Wallet,
  CreditCard,
  Bitcoin,
  Smartphone,
  TrendingUp,
  Eye,
  EyeOff,
  Shield,
  Store,
  Globe,
  Lock,
  ChevronRight,
  Banknote,
  Zap
} from "lucide-react";
import { useState } from "react";
import { WalletPage } from "@/components/wallet-page";
import { ExchangePage } from "@/components/exchange-page";
import { MerchantPage } from "@/components/merchant-page";
import { SecurityPage } from "@/components/security-page";
import { LegalPage } from "@/components/legal-page";

export default function HomePage() {
  const [showBalance, setShowBalance] = useState(true);
  const [currentPage, setCurrentPage] = useState<"home" | "wallet" | "exchange" | "merchant" | "security" | "legal">("home");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-md">
          <button 
            onClick={() => setCurrentPage("home")}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-md">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Beta Pay
            </span>
          </button>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-1">
              <Shield className="w-3 h-3" />
              <span className="text-xs">2FA Actif</span>
            </Badge>
            <Button variant="ghost" size="icon">
              <QrCode className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-md pb-24">
        {currentPage === "wallet" && <WalletPage />}
        {currentPage === "exchange" && <ExchangePage />}
        {currentPage === "merchant" && <MerchantPage />}
        {currentPage === "security" && <SecurityPage />}
        {currentPage === "legal" && <LegalPage />}
        {currentPage === "home" && (
        <>
        {/* Balance Card */}
        <Card className="p-6 mb-6 bg-gradient-to-br from-primary via-primary/90 to-secondary text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-sm opacity-90">Portefeuille universel</span>
              <div className="flex items-center gap-2 mt-1">
                <Globe className="w-4 h-4 opacity-75" />
                <span className="text-xs opacity-75">Multi-devises</span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={() => setShowBalance(!showBalance)}
            >
              {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </Button>
          </div>
          <div className="mb-6">
            <div className="text-4xl font-bold mb-1">
              {showBalance ? "$12,458.50" : "••••••"}
            </div>
            <div className="flex items-center gap-2 text-sm opacity-90">
              <TrendingUp className="w-4 h-4" />
              <span>+2.5% ce mois</span>
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="grid grid-cols-4 gap-3">
            <button className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </div>
              <span className="text-xs">Envoyer</span>
            </button>
            <button className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors">
                <ArrowDownLeft className="w-5 h-5" />
              </div>
              <span className="text-xs">Recevoir</span>
            </button>
            <button className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors">
                <Repeat className="w-5 h-5" />
              </div>
              <span className="text-xs">Échanger</span>
            </button>
            <button className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors">
                <QrCode className="w-5 h-5" />
              </div>
              <span className="text-xs">Scanner</span>
            </button>
          </div>
        </Card>

        {/* Security Banner */}
        <Card className="p-4 mb-6 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-sm">Sécurité renforcée</div>
              <div className="text-xs text-muted-foreground">2FA actif · Cryptage bout en bout</div>
            </div>
            <Lock className="w-4 h-4 text-primary" />
          </div>
        </Card>

        {/* Payment Methods Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Modes de paiement</h2>
            <Button variant="ghost" size="sm">+ Ajouter</Button>
          </div>
          <div className="grid gap-3">
            {/* Bank Accounts */}
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">Compte bancaire</div>
                    <div className="text-sm text-muted-foreground">2 comptes connectés</div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Card>

            {/* Mobile Money */}
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <div className="font-medium">Mobile Money</div>
                    <div className="text-sm text-muted-foreground">MTN · Orange Money</div>
                  </div>
                </div>
                <Badge variant="secondary" className="text-xs">Actif</Badge>
              </div>
            </Card>

            {/* Cryptocurrency */}
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Bitcoin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="font-medium">Crypto-monnaie</div>
                    <div className="text-sm text-muted-foreground">BTC · ETH · USDT</div>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">3 wallets</Badge>
              </div>
            </Card>

            {/* Local Payment Methods */}
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer border-dashed">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                    <Banknote className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="font-medium">Méthodes locales</div>
                    <div className="text-sm text-muted-foreground">Selon votre région</div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Card>
          </div>
        </div>

        {/* Merchant Integration */}
        <Card className="p-5 mb-6 bg-gradient-to-br from-secondary/10 via-secondary/5 to-background border-secondary/20">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <Store className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold">Espace Commerçant</h3>
                <Badge variant="outline" className="text-xs">Nouveau</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Acceptez les paiements Beta Pay et intégrez avec vos systèmes de gestion
              </p>
              <Button size="sm" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-white">
                <Store className="w-4 h-4 mr-2" />
                Devenir commerçant
              </Button>
            </div>
          </div>
        </Card>

        {/* Recent Transactions */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Transactions récentes</h2>
            <Button variant="ghost" size="sm">Voir tout</Button>
          </div>
          <div className="space-y-3">
            <Card className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                    <ArrowUpRight className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <div className="font-medium">Jean Dupont</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <span>Aujourd'hui, 14:30</span>
                      <Badge variant="secondary" className="text-xs px-1.5 py-0">
                        Mobile Money
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-destructive">-$45.00</div>
                  <div className="text-xs text-muted-foreground">USD</div>
                </div>
              </div>
            </Card>

            <Card className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <ArrowDownLeft className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">Marie Laurent</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <span>Hier, 09:15</span>
                      <Badge variant="outline" className="text-xs px-1.5 py-0">
                        Banque
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-secondary">+$120.00</div>
                  <div className="text-xs text-muted-foreground">USD</div>
                </div>
              </div>
            </Card>

            <Card className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <Repeat className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="font-medium">Échange EUR → USD</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <span>2 jours</span>
                      <Badge variant="outline" className="text-xs px-1.5 py-0">
                        Crypto
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">€200.00</div>
                  <div className="text-xs text-muted-foreground">Converti</div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Currency Exchange Banner */}
        <Card className="p-6 bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1 flex items-center gap-2">
                Échange instantané
                <Badge variant="secondary" className="text-xs">Blockchain</Badge>
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                Convertissez instantanément entre devises fiduciaires et crypto-monnaies avec les meilleurs taux
              </p>
              <Button size="sm" className="bg-gradient-to-r from-accent to-primary hover:opacity-90">
                <Repeat className="w-4 h-4 mr-2" />
                Échanger maintenant
              </Button>
            </div>
          </div>
        </Card>

        {/* Regional Support Info */}
        <Card className="p-4 mt-6 border-dashed">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-muted-foreground" />
            <div className="flex-1">
              <div className="text-sm font-medium">Disponible mondialement</div>
              <div className="text-xs text-muted-foreground">
                Marchés émergents: Afrique, Asie, Europe, Amériques
              </div>
            </div>
          </div>
        </Card>

        {/* Legal footer links */}
        <div className="flex items-center justify-center gap-4 mt-6 mb-2">
          <button
            onClick={() => setCurrentPage("legal")}
            className="text-xs text-muted-foreground hover:text-primary transition-colors underline underline-offset-2"
          >
            Politique de confidentialité
          </button>
          <span className="text-muted-foreground text-xs">·</span>
          <button
            onClick={() => setCurrentPage("legal")}
            className="text-xs text-muted-foreground hover:text-primary transition-colors underline underline-offset-2"
          >
            Conditions d'utilisation
          </button>
        </div>
        </>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg">
        <div className="container mx-auto px-4 max-w-md">
          <div className="grid grid-cols-4 gap-4 py-3">
            <button 
              onClick={() => setCurrentPage("home")}
              className={`flex flex-col items-center gap-1 transition-colors ${
                currentPage === "home" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Wallet className="w-6 h-6" />
              <span className="text-xs font-medium">Accueil</span>
            </button>
            <button 
              onClick={() => setCurrentPage("exchange")}
              className={`flex flex-col items-center gap-1 transition-colors ${
                currentPage === "exchange" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Repeat className="w-6 h-6" />
              <span className="text-xs">Échanger</span>
            </button>
            <button 
              onClick={() => setCurrentPage("merchant")}
              className={`flex flex-col items-center gap-1 transition-colors ${
                currentPage === "merchant" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Store className="w-6 h-6" />
              <span className="text-xs">Commerce</span>
            </button>
            <button 
              onClick={() => setCurrentPage("security")}
              className={`flex flex-col items-center gap-1 transition-colors ${
                currentPage === "security" ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Shield className="w-6 h-6" />
              <span className="text-xs">Sécurité</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
