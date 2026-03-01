"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Shield,
  FileText,
  ChevronDown,
  ChevronUp,
  Lock,
  Database,
  Globe,
  Eye,
  Bell,
  Users,
  Gavel,
  CreditCard,
  AlertTriangle,
  Mail,
} from "lucide-react";

type Tab = "privacy" | "terms";

interface Section {
  icon: React.ReactNode;
  title: string;
  content: string[];
}

function AccordionItem({ section }: { section: Section }) {
  const [open, setOpen] = useState(false);
  return (
    <Card className="overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/40 transition-colors"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            {section.icon}
          </div>
          <span className="font-medium text-sm text-balance">{section.title}</span>
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-2 border-t border-border pt-3">
          {section.content.map((para, i) => (
            <p key={i} className="text-sm text-muted-foreground leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      )}
    </Card>
  );
}

const privacySections: Section[] = [
  {
    icon: <Database className="w-4 h-4 text-primary" />,
    title: "Données collectées",
    content: [
      "Beta Pay collecte les informations nécessaires au bon fonctionnement du service : nom complet, adresse e-mail, numéro de téléphone, pièce d'identité officielle et selfie de vérification (KYC).",
      "Les données financières collectées comprennent les numéros de comptes bancaires (chiffrés), les identifiants de wallets crypto, les numéros de Mobile Money, ainsi que l'historique des transactions.",
      "Nous collectons également des données techniques telles que l'adresse IP, l'identifiant de l'appareil, les journaux d'activité et les métadonnées de localisation à des fins de prévention de la fraude.",
    ],
  },
  {
    icon: <Eye className="w-4 h-4 text-primary" />,
    title: "Utilisation des données",
    content: [
      "Vos données personnelles sont utilisées exclusivement pour : exécuter vos transactions, vérifier votre identité conformément aux obligations légales (AML/KYC), détecter et prévenir les fraudes, et améliorer nos services.",
      "Beta Pay ne vend, ne loue, ni ne partage vos données personnelles avec des tiers à des fins commerciales. Le partage se limite aux prestataires de services essentiels (banques partenaires, fournisseurs de paiement) sous contrat de confidentialité strict.",
      "Des données anonymisées et agrégées peuvent être utilisées à des fins analytiques internes pour améliorer l'expérience utilisateur.",
    ],
  },
  {
    icon: <Lock className="w-4 h-4 text-primary" />,
    title: "Protection et sécurité des données",
    content: [
      "Toutes les données sensibles sont chiffrées en transit (TLS 1.3) et au repos (AES-256). Les informations bancaires et les identifiants de wallets sont stockés dans des environnements sécurisés conformes aux normes PCI-DSS.",
      "L'accès aux données est strictement limité au personnel autorisé. Des audits de sécurité réguliers et des tests d'intrusion sont effectués pour garantir l'intégrité de nos systèmes.",
      "En cas de violation de données, Beta Pay s'engage à notifier les utilisateurs concernés et les autorités compétentes dans les 72 heures suivant la découverte de l'incident.",
    ],
  },
  {
    icon: <Bell className="w-4 h-4 text-primary" />,
    title: "Cookies et traçabilité",
    content: [
      "Beta Pay utilise des cookies fonctionnels indispensables au fonctionnement de l'application (session, authentification). Des cookies analytiques peuvent être utilisés avec votre consentement explicite.",
      "Vous pouvez gérer vos préférences de cookies depuis les paramètres de l'application à tout moment. Le refus des cookies non essentiels n'affecte pas les fonctionnalités principales.",
    ],
  },
  {
    icon: <Globe className="w-4 h-4 text-primary" />,
    title: "Transferts internationaux",
    content: [
      "Dans le cadre de nos opérations internationales (Afrique, Asie, Europe, Amériques), vos données peuvent être traitées dans des pays tiers offrant un niveau de protection adéquat reconnu ou encadré par des clauses contractuelles types.",
      "Beta Pay s'assure que tout transfert de données vers des pays tiers est conforme au RGPD et aux réglementations locales applicables.",
    ],
  },
  {
    icon: <Users className="w-4 h-4 text-primary" />,
    title: "Vos droits",
    content: [
      "Conformément aux lois applicables sur la protection des données (RGPD, lois africaines et asiatiques pertinentes), vous bénéficiez des droits suivants : accès, rectification, effacement, portabilité, limitation et opposition au traitement de vos données.",
      "Pour exercer vos droits, contactez notre Délégué à la Protection des Données (DPO) à l'adresse : privacy@betapay.app. Nous répondons à toute demande dans un délai maximum de 30 jours.",
      "Vous avez le droit d'introduire une réclamation auprès de l'autorité de contrôle compétente dans votre pays de résidence.",
    ],
  },
  {
    icon: <Mail className="w-4 h-4 text-primary" />,
    title: "Contact & Mises à jour",
    content: [
      "Responsable du traitement : Beta Pay SAS — 14 avenue de la Fintech, 75009 Paris, France. DPO : privacy@betapay.app.",
      "Cette politique de confidentialité peut être mise à jour périodiquement. Toute modification significative vous sera notifiée par e-mail ou via l'application au moins 30 jours avant son entrée en vigueur.",
      "Dernière mise à jour : 25 février 2026.",
    ],
  },
];

const termsSections: Section[] = [
  {
    icon: <FileText className="w-4 h-4 text-primary" />,
    title: "Acceptation des conditions",
    content: [
      "En créant un compte Beta Pay ou en utilisant nos services, vous acceptez sans réserve les présentes Conditions Générales d'Utilisation (CGU). Si vous n'acceptez pas ces conditions, vous ne devez pas utiliser nos services.",
      "Beta Pay se réserve le droit de modifier ces CGU à tout moment. Les modifications entrent en vigueur 30 jours après leur notification. L'utilisation continue du service après cette période vaut acceptation des nouvelles conditions.",
    ],
  },
  {
    icon: <Users className="w-4 h-4 text-primary" />,
    title: "Éligibilité et inscription",
    content: [
      "Pour utiliser Beta Pay, vous devez être âgé d'au moins 18 ans et avoir la capacité juridique de conclure des contrats dans votre juridiction. Certaines fonctionnalités peuvent être limitées selon votre pays de résidence.",
      "Lors de l'inscription, vous vous engagez à fournir des informations exactes, complètes et à jour. Vous êtes responsable de la confidentialité de vos identifiants de connexion et de toute activité effectuée depuis votre compte.",
      "Beta Pay se réserve le droit de refuser ou de clôturer tout compte ne respectant pas les critères d'éligibilité ou dont les informations fournies s'avèrent inexactes.",
    ],
  },
  {
    icon: <CreditCard className="w-4 h-4 text-primary" />,
    title: "Services de paiement et transactions",
    content: [
      "Beta Pay permet l'envoi, la réception et l'échange de fonds via différents modes : comptes bancaires, Mobile Money (MTN, Orange Money, etc.), crypto-monnaies (BTC, ETH, USDT) et méthodes locales selon les régions.",
      "Toutes les transactions sont irrévocables une fois confirmées sur la blockchain ou validées par les systèmes bancaires partenaires. Il vous incombe de vérifier les informations du destinataire avant toute validation.",
      "Des limites de transaction journalières et mensuelles s'appliquent selon votre niveau de vérification KYC. Ces limites sont affichées dans votre espace utilisateur et peuvent évoluer selon la réglementation locale.",
      "Beta Pay applique des frais de service variables selon le type de transaction, le montant et la devise. Les frais applicables sont toujours affichés clairement avant la confirmation de toute transaction.",
    ],
  },
  {
    icon: <Globe className="w-4 h-4 text-primary" />,
    title: "Échange de devises",
    content: [
      "Les taux de change affichés sont indicatifs et peuvent fluctuer entre le moment de votre demande et la confirmation de la transaction. Beta Pay s'engage à appliquer les meilleurs taux de marché disponibles.",
      "L'échange entre devises fiduciaires et crypto-monnaies est soumis aux conditions du marché. Beta Pay ne peut être tenu responsable des pertes liées aux fluctuations des marchés financiers ou cryptographiques.",
    ],
  },
  {
    icon: <Shield className="w-4 h-4 text-primary" />,
    title: "Obligations de sécurité",
    content: [
      "Vous vous engagez à activer l'authentification à deux facteurs (2FA) et à maintenir vos informations de connexion confidentielles. Toute compromission de votre compte doit être signalée immédiatement à support@betapay.app.",
      "Il est strictement interdit d'utiliser Beta Pay à des fins de blanchiment d'argent, de financement du terrorisme, ou de toute activité illégale. Beta Pay se réserve le droit de signaler toute activité suspecte aux autorités compétentes.",
      "En cas de perte ou de vol de votre appareil, vous devez bloquer votre compte immédiatement via le centre de sécurité ou en contactant notre support disponible 24h/24, 7j/7.",
    ],
  },
  {
    icon: <Store className="w-4 h-4 text-primary" />,
    title: "Espace commerçant",
    content: [
      "Les commerçants utilisant l'API Beta Pay ou les outils d'intégration s'engagent à respecter les directives d'utilisation, à maintenir des niveaux de sécurité adéquats et à ne pas utiliser les services pour des activités prohibées.",
      "Beta Pay met à disposition une API documentée pour l'intégration des paiements. Toute utilisation de l'API doit respecter les limites d'utilisation fixées dans le contrat commerçant.",
      "Les paiements reçus par les commerçants sont soumis à un délai de disponibilité de 1 à 3 jours ouvrés, sauf accord spécifique. Beta Pay se réserve le droit de retenir les fonds en cas de suspicion de fraude.",
    ],
  },
  {
    icon: <AlertTriangle className="w-4 h-4 text-primary" />,
    title: "Limitation de responsabilité",
    content: [
      "Beta Pay s'engage à fournir ses services avec le plus grand soin, mais ne peut garantir une disponibilité ininterrompue. En cas d'indisponibilité planifiée, une notification préalable sera envoyée aux utilisateurs.",
      "Beta Pay ne saurait être tenu responsable des pertes indirectes, consécutives ou imprévues résultant de l'utilisation ou de l'impossibilité d'utiliser les services, dans les limites autorisées par la loi applicable.",
      "La responsabilité totale de Beta Pay envers un utilisateur ne pourra excéder le montant des frais payés par cet utilisateur au cours des 12 mois précédant l'événement donnant lieu à la réclamation.",
    ],
  },
  {
    icon: <Gavel className="w-4 h-4 text-primary" />,
    title: "Droit applicable et litiges",
    content: [
      "Les présentes CGU sont régies par le droit français. Tout litige relatif à leur interprétation ou exécution sera soumis à la compétence exclusive des tribunaux de Paris, sauf disposition légale contraire applicable dans votre pays.",
      "Avant toute action judiciaire, les parties s'engagent à tenter une résolution amiable du litige. En cas d'échec, vous pouvez également recourir à un médiateur agréé ou aux procédures de règlement en ligne des litiges (RLL) disponibles dans l'Union Européenne.",
      "Dernière mise à jour : 25 février 2026.",
    ],
  },
];

export function LegalPage() {
  const [tab, setTab] = useState<Tab>("privacy");

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-sm">
          <Gavel className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-foreground">Informations légales</h1>
          <p className="text-xs text-muted-foreground">Beta Pay — Dernière mise à jour : fév. 2026</p>
        </div>
      </div>

      {/* Tab switcher */}
      <div className="flex bg-muted rounded-xl p-1 gap-1">
        <button
          onClick={() => setTab("privacy")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === "privacy"
              ? "bg-card text-primary shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Lock className="w-4 h-4" />
          Confidentialité
        </button>
        <button
          onClick={() => setTab("terms")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${
            tab === "terms"
              ? "bg-card text-primary shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <FileText className="w-4 h-4" />
          Conditions
        </button>
      </div>

      {/* Intro banner */}
      {tab === "privacy" ? (
        <Card className="p-4 bg-primary/5 border-primary/20 flex items-start gap-3">
          <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">Politique de Confidentialité</p>
            <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
              Nous traitons vos données personnelles conformément au RGPD et aux lois locales applicables. Votre vie privée est notre priorité.
            </p>
          </div>
          <Badge variant="secondary" className="text-xs flex-shrink-0">RGPD</Badge>
        </Card>
      ) : (
        <Card className="p-4 bg-primary/5 border-primary/20 flex items-start gap-3">
          <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">Conditions Générales d'Utilisation</p>
            <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
              Ces conditions régissent l'utilisation de Beta Pay. Lisez-les attentivement avant d'utiliser nos services.
            </p>
          </div>
          <Badge variant="secondary" className="text-xs flex-shrink-0">v2.0</Badge>
        </Card>
      )}

      {/* Accordion sections */}
      <div className="space-y-2">
        {(tab === "privacy" ? privacySections : termsSections).map((section, i) => (
          <AccordionItem key={i} section={section} />
        ))}
      </div>

      {/* Footer */}
      <Card className="p-4 border-dashed">
        <p className="text-xs text-muted-foreground text-center leading-relaxed">
          Pour toute question relative à ces documents, contactez-nous à{" "}
          <span className="text-primary font-medium">legal@betapay.app</span>
          <br />
          Beta Pay SAS — Paris, France
        </p>
      </Card>

      {/* Accept button (decorative CTA) */}
      <Button className="w-full" size="lg">
        <Shield className="w-4 h-4 mr-2" />
        J'ai lu et j'accepte
      </Button>
    </div>
  );
}
