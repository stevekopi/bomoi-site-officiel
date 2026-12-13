export type DownloadApplication = "bomoi-pos" | "bomoi-exchange-pos" | "bomoi-stock-client";

export const mobileApplications: {
  id: DownloadApplication;
  manual: string;
  name: string;
  description: string;
  googlePlayUrl?: string;
}[] = [
  { id: "bomoi-pos", manual: "pos", name: "Bomoi Stock POS (BS POS)", description: "Ventes, encaissements, reçus et synchronisation pour vos équipes commerciales.", googlePlayUrl: "https://play.google.com/store/apps/details?id=com.bomoi.stock.pos" },
  { id: "bomoi-exchange-pos", manual: "exchange-pos", name: "Bomoi Exchange POS", description: "Achats et ventes de devises, reçus et opérations hors ligne pour les agents de change." },
  { id: "bomoi-stock-client", manual: "stock-client", name: "BS Client — Bomoi Stock Client", description: "Commandes, livraisons, paiements et relevés personnels de vos clients.", googlePlayUrl: "https://play.google.com/store/apps/details?id=com.bomoi.stock.customer" },
];
