"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { 
  Shield,
  Lock,
  Smartphone,
  Key,
  Eye,
  AlertTriangle,
  CheckCircle2,
  Fingerprint,
  Bell,
  Activity
} from "lucide-react";

export function SecurityPage() {
  const securityFeatures = [
    {
      icon: Smartphone,
      title: "Authentification à deux facteurs (2FA)",
      description: "Protégez votre compte avec une double vérification",
      status: true,
      critical: true
    },
    {
      icon: Lock,
      title: "Cryptage bout en bout",
      description: "Toutes vos données sont cryptées",
      status: true,
      critical: true
    },
    {
      icon: Fingerprint,
      title: "Biométrie",
      description: "Déverrouillez avec empreinte ou Face ID",
      status: true,
      critical: false
    },
    {
      icon: Bell,
      title: "Notifications de sécurité",
      description: "Alertes pour activités inhabituelles",
      status: true,
      critical: false
    }
  ];

  const recentActivity = [
    {
      action: "Connexion réussie",
      device: "iPhone 12 Pro",
      location: "Paris, France",
      time: "Il y a 2 heures",
      status: "success"
    },
    {
      action: "Changement de mot de passe",
      device: "MacBook Pro",
      location: "Paris, France",
      time: "Il y a 1 jour",
      status: "success"
    },
    {
      action: "Tentative de connexion bloquée",
      device: "Appareil inconnu",
      location: "Lagos, Nigeria",
      time: "Il y a 3 jours",
      status: "warning"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Sécurité</h1>
        <p className="text-sm text-muted-foreground">Protégez votre compte et vos transactions</p>
      </div>

      {/* Security Status */}
      <Card className="p-6 bg-gradient-to-br from-primary/10 via-secondary/5 to-background border-primary/20">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-bold">Excellente sécurité</h2>
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm text-muted-foreground">
              Votre compte est bien protégé avec toutes les fonctionnalités de sécurité
            </p>
          </div>
        </div>
      </Card>

      {/* Security Features */}
      <div>
        <h2 className="font-semibold mb-4">Fonctionnalités de sécurité</h2>
        <div className="space-y-3">
          {securityFeatures.map((feature) => (
            <Card key={feature.title} className="p-4">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  feature.status ? "bg-primary/10" : "bg-muted"
                }`}>
                  <feature.icon className={`w-6 h-6 ${
                    feature.status ? "text-primary" : "text-muted-foreground"
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-sm">{feature.title}</span>
                    {feature.critical && (
                      <Badge variant="secondary" className="text-xs">Essentiel</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </div>
                <Switch checked={feature.status} />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Transaction Monitoring */}
      <Card className="p-5 bg-gradient-to-r from-secondary/10 to-primary/10">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold mb-1">Surveillance des transactions</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Nos systèmes surveillent automatiquement vos transactions pour détecter toute activité suspecte
            </p>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-green-600 font-medium">Aucune activité suspecte détectée</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Recent Activity */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Activité récente</h2>
          <Button variant="ghost" size="sm">
            <Eye className="w-4 h-4 mr-2" />
            Voir tout
          </Button>
        </div>
        <div className="space-y-3">
          {recentActivity.map((activity, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  activity.status === "success" 
                    ? "bg-green-100 dark:bg-green-900/20" 
                    : "bg-yellow-100 dark:bg-yellow-900/20"
                }`}>
                  {activity.status === "success" ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium mb-1">{activity.action}</div>
                  <div className="text-xs text-muted-foreground space-y-0.5">
                    <div>Appareil: {activity.device}</div>
                    <div>Localisation: {activity.location}</div>
                    <div>{activity.time}</div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-3">
        <Button variant="outline" className="justify-start h-auto py-4">
          <Key className="w-5 h-5 mr-3" />
          <div className="text-left">
            <div className="font-semibold">Changer le mot de passe</div>
            <div className="text-xs text-muted-foreground">Dernière modification: il y a 1 mois</div>
          </div>
        </Button>
        <Button variant="outline" className="justify-start h-auto py-4">
          <Smartphone className="w-5 h-5 mr-3" />
          <div className="text-left">
            <div className="font-semibold">Gérer les appareils</div>
            <div className="text-xs text-muted-foreground">3 appareils connectés</div>
          </div>
        </Button>
      </div>

      {/* Security Tips */}
      <Card className="p-4 border-dashed">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <span className="font-medium">Conseil de sécurité:</span>
            <span className="text-muted-foreground"> Ne partagez jamais vos codes 2FA ou mots de passe avec qui que ce soit, même avec le support Beta Pay.</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
