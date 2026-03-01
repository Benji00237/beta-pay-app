"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Store,
  QrCode,
  BarChart3,
  Package,
  Users,
  CreditCard,
  Settings,
  CheckCircle2,
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Zap
} from "lucide-react";

export function MerchantPage() {
  const features = [
    { 
      icon: QrCode, 
      title: "Paiements QR", 
      description: "Acceptez les paiements par QR code",
      status: "active"
    },
    { 
      icon: CreditCard, 
      title: "Tous modes de paiement", 
      description: "Bank, Mobile Money, Crypto",
      status: "active"
    },
    { 
      icon: BarChart3, 
      title: "Gestion de stock", 
      description: "Intégration avec votre inventaire",
      status: "coming"
    },
    { 
      icon: Package, 
      title: "Facturation", 
      description: "Système de facturation intégré",
      status: "active"
    }
  ];

  const stats = [
    { label: "Ventes aujourd'hui", value: "$2,450", change: "+12%", icon: DollarSign },
    { label: "Transactions", value: "45", change: "+8%", icon: ShoppingBag },
    { label: "Clients actifs", value: "128", change: "+15%", icon: Users },
    { label: "Taux de réussite", value: "99.2%", change: "+0.5%", icon: CheckCircle2 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Espace Commerçant</h1>
          <p className="text-sm text-muted-foreground">Gérez vos paiements et votre commerce</p>
        </div>
        <Button size="sm" variant="outline">
          <Settings className="w-4 h-4 mr-2" />
          Paramètres
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div className={`w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-4 h-4 text-primary" />
              </div>
              <Badge variant="secondary" className="text-xs text-green-600">
                {stat.change}
              </Badge>
            </div>
            <div className="text-2xl font-bold mb-1">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="p-6 bg-gradient-to-br from-primary/10 via-secondary/5 to-background">
        <h2 className="font-semibold mb-4">Actions rapides</h2>
        <div className="grid grid-cols-2 gap-3">
          <Button className="h-auto py-4 flex-col gap-2">
            <QrCode className="w-6 h-6" />
            <span className="text-sm">Scanner paiement</span>
          </Button>
          <Button variant="outline" className="h-auto py-4 flex-col gap-2">
            <Package className="w-6 h-6" />
            <span className="text-sm">Nouvelle vente</span>
          </Button>
        </div>
      </Card>

      {/* Features */}
      <div>
        <h2 className="font-semibold mb-4">Fonctionnalités</h2>
        <div className="grid gap-3">
          {features.map((feature) => (
            <Card key={feature.title} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  feature.status === "active" ? "bg-secondary" : "bg-muted"
                }`}>
                  <feature.icon className={`w-6 h-6 ${
                    feature.status === "active" ? "text-white" : "text-muted-foreground"
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{feature.title}</span>
                    {feature.status === "active" ? (
                      <Badge variant="secondary" className="text-xs">Actif</Badge>
                    ) : (
                      <Badge variant="outline" className="text-xs">Bientôt</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Integration Info */}
      <Card className="p-6 bg-gradient-to-r from-secondary/10 to-primary/10 border-secondary/20">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-secondary to-primary rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold mb-1">Intégration API</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Intégrez Beta Pay à vos systèmes existants via notre API de paiement
            </p>
            <Button size="sm" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-white">
              Documentation API
            </Button>
          </div>
        </div>
      </Card>

      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Transactions récentes</h2>
          <Button variant="ghost" size="sm">Voir tout</Button>
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <div className="font-medium">Paiement #{1000 + i}</div>
                    <div className="text-xs text-muted-foreground">Il y a {i * 15} min</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-secondary">+${45 * i}.00</div>
                  <Badge variant="secondary" className="text-xs">Complété</Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
