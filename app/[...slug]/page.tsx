import { notFound } from "next/navigation";
import { manualCatalog, manualRoutes, legacyStockRoutes, resolveManualRoute } from "../manual/catalog";
import BomoiSite from "../BomoiSite";
import { products, productRoutes } from "../products/catalog";

export const dynamicParams = false;

const staticRoutes = [
  "a-propos",
  "produits",
  ...productRoutes,
  "modules",
  "secteurs",
  "avantages",
  "abonnements",
  "actualites",
  "telechargements",
  "telechargements/bomoi-exchange-pos",
  "telechargements/bomoi-pos",
  "telechargements/bomoi-stock-client",
  "documentation",
  ...manualRoutes,
  ...legacyStockRoutes,
  "documentation/bomoi-school",
  "notes-de-version",
  "partenaires",
  "demonstration",
  "contact",
  "faq",
  "confidentialite",
  "confidentialite/bs-client",
  "confidentialite/stock-pos",
  "confidentialite/exchange-pos",
  "confidentialite/bomoi-tontine",
  "confidentialite/sigpec-mobile",
  "conditions-utilisation/bs-client",
  "conditions-utilisation/stock-pos",
  "conditions-utilisation/bomoi-tontine",
  "conditions-utilisation/exchange-pos",
  "commentaires/bs-client",
  "suppression-compte/bs-client",
];

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const route = slug.join("/");
  if (route === "produits") return {
    title: "Produits Bomoi : Web, Stock, Exchange, Finance, Projets et Tontine",
    description: "Découvrez les produits métier de Bomoi Web et leurs applications mobiles : Stock POS, Exchange POS et BS Client. Usages, fonctions et guides.",
    alternates: { canonical: "https://bomoi.cd/produits/" },
  };
  const product = products.find(item => route === `produits/${item.slug}`);
  if (product) return {
    title: `${product.name} · ${product.category.toLocaleLowerCase("fr")} | Bomoi`,
    description: product.intro,
    alternates: { canonical: `https://bomoi.cd/produits/${product.slug}/` },
    openGraph: { type: "website", siteName: "Bomoi", locale: "fr_CD", url: `https://bomoi.cd/produits/${product.slug}/`, title: `${product.name} | Bomoi`, description: product.intro, images: [{ url: product.image, alt: product.imageAlt }] },
    twitter: { card: "summary_large_image", title: `${product.name} | Bomoi`, description: product.intro, images: [product.image] },
  };
  if (route === "abonnements") return {
    title: "Abonnements par utilisateur et par mois | Bomoi",
    description: "Bomoi dès 2 utilisateurs : 60 USD/mois pour 2, 25 USD par utilisateur de 3 à 29, puis 20 USD de 30 à 50. Au-delà de 50, tarif à négocier. Simulez votre abonnement.",
    alternates: { canonical: "https://bomoi.cd/abonnements/" },
  };
  if(route==="telechargements")return {title:"Applications Android et guides utilisateurs | Bomoi",description:"Téléchargez BS POS et BS Client sur Google Play. Découvrez aussi Bomoi Exchange POS et consultez les guides et manuels des applications Bomoi.",alternates:{canonical:"https://bomoi.cd/telechargements"}};
  if(route==="telechargements/bomoi-exchange-pos")return {title:"Application Bomoi Exchange POS pour Android | Bomoi",description:"Bomoi Exchange POS : achats et ventes de devises, opérations hors ligne et manuel utilisateur. Lien Google Play à venir.",alternates:{canonical:"https://bomoi.cd/telechargements/bomoi-exchange-pos"}};
  if(route==="telechargements/bomoi-stock-client")return {title:"Application BS Client pour Android | Bomoi",description:"Découvrez BS Client pour consulter vos commandes, livraisons, paiements et relevés personnels. Téléchargez l’application sur Google Play et consultez son manuel.",alternates:{canonical:"https://bomoi.cd/telechargements/bomoi-stock-client"}};
  if(route==="telechargements/bomoi-pos")return {title:"Application Bomoi Stock POS pour Android | Bomoi",description:"Découvrez Bomoi Stock POS pour téléphone, tablette et terminal Android. Téléchargez BS POS sur Google Play et consultez son manuel utilisateur.",alternates:{canonical:"https://bomoi.cd/telechargements/bomoi-pos"}};
  if (route === "documentation/bomoi-school") return { title: "Bomoi School · Documentation à venir | Bomoi", description: "Espace réservé à la documentation du futur module scolaire Bomoi School. Guides en préparation.", alternates: { canonical: "https://bomoi.cd/documentation/bomoi-school" } };
  if (route === "documentation") return { title: "Documentation Bomoi Stock, Espace client, Exchange, POS et School | Bomoi", description: "Guides et manuels utilisateurs Bomoi Stock, espace client mobile, Bomoi Exchange et Bomoi Stock POS. Espace Bomoi School à venir.", alternates: { canonical: "https://bomoi.cd/documentation" } };
  if (route === "suppression-compte/bs-client") return {
    title: "Suppression du compte BS Client et des données | Bomoi",
    description: "Demandez à Bomoi la suppression de votre compte BS Client et de ses données, même après désinstallation de l’application.",
    alternates: { canonical: "https://bomoi.cd/suppression-compte/bs-client/" },
  };
  if (route === "commentaires/bs-client") return {
    title: "Commentaires et assistance BS Client | Bomoi",
    description: "Signalez un problème ou proposez une amélioration de BS Client à l’équipe Bomoi.",
    alternates: { canonical: "https://bomoi.cd/commentaires/bs-client/" },
  };
  if (route === "conditions-utilisation/bomoi-tontine") return {
    title: "Conditions d’utilisation de Bomoi Tontine | Bomoi",
    description: "Accès au compte membre, suivi des cotisations et des cagnottes, utilisation hors ligne, messagerie et gestion des données dans Bomoi Tontine.",
    alternates: { canonical: "https://bomoi.cd/conditions-utilisation/bomoi-tontine/" },
  };
  if (route === "conditions-utilisation/exchange-pos") return {
    title: "Conditions d’utilisation de Bomoi Exchange POS | Bomoi",
    description: "Conditions d’accès et d’utilisation de Bomoi Exchange POS : compte agent, opérations de change, travail hors ligne, synchronisation, justificatifs, reçus et assistance.",
    alternates: { canonical: "https://bomoi.cd/conditions-utilisation/exchange-pos/" },
  };
  if (route === "conditions-utilisation/stock-pos") return {
    title: "Conditions d’utilisation de Bomoi Stock POS | Bomoi",
    description: "Conditions d’accès et d’utilisation de Stock POS : compte agent, ventes, encaissements, synchronisation hors ligne, impression, données et assistance.",
    alternates: { canonical: "https://bomoi.cd/conditions-utilisation/stock-pos/" },
  };
  if (route === "conditions-utilisation/bs-client") return {
    title: "Conditions d’utilisation de BS Client | Bomoi",
    description: "Conditions d’accès au compte client, aux entreprises, aux opérations et à la messagerie dans BS Client.",
    alternates: { canonical: "https://bomoi.cd/conditions-utilisation/bs-client/" },
  };
  if (route === "confidentialite/bomoi-tontine") return {
    title: "Politique de confidentialité de Bomoi Tontine | Bomoi",
    description: "Données des membres de Bomoi Tontine, cotisations, cagnottes, messagerie, notifications et demandes de suppression.",
    alternates: { canonical: "https://bomoi.cd/confidentialite/bomoi-tontine/" },
  };
  if (route === "confidentialite/sigpec-mobile") return {
    title: "Politique de confidentialité de SIGPEC Mobile | Bomoi",
    description: "Données des agents payeurs et des bénéficiaires, paie, régularisations, justificatifs, stockage hors ligne, conservation et demandes relatives aux données dans SIGPEC Mobile.",
    alternates: { canonical: "https://bomoi.cd/confidentialite/sigpec-mobile/" },
  };
  if (route === "confidentialite/exchange-pos") return {
    title: "Politique de confidentialité de Bomoi Exchange POS | Bomoi",
    description: "Compte agent, opérations de change, justificatifs, stockage hors ligne, impression, conservation et demandes de suppression dans Bomoi Exchange POS.",
    alternates: { canonical: "https://bomoi.cd/confidentialite/exchange-pos/" },
  };
  if (route === "confidentialite/stock-pos") return {
    title: "Politique de confidentialité de Bomoi Stock POS | Bomoi",
    description: "Données du compte agent, clients, ventes, caisse, stockage hors ligne, scan, impression et demandes relatives aux données dans Stock POS.",
    alternates: { canonical: "https://bomoi.cd/confidentialite/stock-pos/" },
  };
  if (route === "confidentialite/bs-client") return {
    title: "Politique de confidentialité de BS Client | Bomoi",
    description: "Données du compte, opérations, messagerie, photos, notifications et demandes relatives aux données personnelles dans Bomoi Stock Client.",
    alternates: { canonical: "https://bomoi.cd/confidentialite/bs-client/" },
  };
  const resolved = resolveManualRoute(route);
  if (!resolved) return {};
  const metadata = manualCatalog[resolved.product];
  const chapter = metadata.data.sections.find(section => section.id === resolved.chapterId);
  const canonical = `https://bomoi.cd/documentation/bomoi-${resolved.product}${resolved.chapterId ? `/${resolved.chapterId}` : ""}`;
  return { title: chapter ? `${chapter.title} | Manuel ${metadata.name}` : `Manuel utilisateur ${metadata.name} | Bomoi`, description: chapter?.intro ?? metadata.description, alternates: { canonical } };
}

export function generateStaticParams() {
  return staticRoutes.map((route) => ({ slug: route.split("/") }));
}

export default async function CatchAll({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const resolved = resolveManualRoute(slug.join("/"));
  if (resolved && (slug.length > 3 || (resolved.chapterId && !manualCatalog[resolved.product].data.sections.some(section => section.id === resolved.chapterId)))) notFound();
  if (slug[0] === "documentation" && slug[1] === "bomoi-school" && slug.length !== 2) notFound();
  return <BomoiSite route={`/${slug.join("/")}`} />;
}
