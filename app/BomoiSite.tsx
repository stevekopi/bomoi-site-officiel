/* eslint-disable @next/next/no-html-link-for-pages, react-hooks/set-state-in-effect */
"use client";

import { AnchorHTMLAttributes, CSSProperties, FormEvent, useEffect, useState } from "react";
import i18n from "./i18n";
import { planCategories, subscriptionQuote } from "./pricing";
import { products, type Product } from "./products/catalog";
import { mobileApplications } from "./downloads/catalog";
import PosManual from "./manual/PosManual";
import DocumentationHub, { SchoolDocumentation } from "./manual/DocumentationHub";
import { resolveManualRoute } from "./manual/catalog";
import { MobileDownloadsHub, MobileDownloadsPage } from "./downloads/MobileDownloads";

type IconName = "stock" | "sales" | "accounting" | "multi" | "mobile" | "api" | "report" | "users";
type Module = { title: string; desc: string; icon: IconName; group: string };

const modules: Module[] = [
  { title: "Gestion des stocks", desc: "Suivez les quantités, les coûts et la disponibilité en temps réel.", icon: "stock", group: "Stocks" },
  { title: "Articles et catégories", desc: "Structurez votre catalogue, unités, groupes et tarifs.", icon: "stock", group: "Stocks" },
  { title: "Entrées et sorties", desc: "Tracez chaque mouvement, transfert et ajustement de stock.", icon: "stock", group: "Stocks" },
  { title: "Inventaires", desc: "Comparez le stock théorique au physique et validez les écarts.", icon: "report", group: "Stocks" },
  { title: "Ventes et commandes", desc: "Gérez le cycle client, de la commande à la facturation.", icon: "sales", group: "Ventes" },
  { title: "Paiements clients", desc: "Suivez les règlements, soldes et échéances par client.", icon: "sales", group: "Ventes" },
  { title: "Livraisons et tournées", desc: "Planifiez les tournées et contrôlez les quantités livrées.", icon: "sales", group: "Ventes" },
  { title: "Achats et fournisseurs", desc: "Pilotez commandes, réceptions et comptes fournisseurs.", icon: "stock", group: "Achats" },
  { title: "Comptabilité", desc: "Automatisez les écritures et disposez d'états financiers fiables.", icon: "accounting", group: "Finance" },
  { title: "Trésorerie", desc: "Centralisez caisses, banques, encaissements et décaissements.", icon: "accounting", group: "Finance" },
  { title: "Rapports et tableaux de bord", desc: "Transformez vos données en décisions avec des indicateurs clairs.", icon: "report", group: "Pilotage" },
  { title: "Gestion multisite", desc: "Supervisez plusieurs magasins, dépôts et filiales depuis un espace unique.", icon: "multi", group: "Pilotage" },
  { title: "Utilisateurs et permissions", desc: "Attribuez précisément les rôles et sécurisez les opérations sensibles.", icon: "users", group: "Administration" },
  { title: "Bomoi Sales Mobile", desc: "Vendez et consultez l'essentiel depuis Android et iOS.", icon: "mobile", group: "Mobilité" },
  { title: "API et intégrations", desc: "Connectez Bomoi à vos services grâce à une API documentée.", icon: "api", group: "Écosystème" },
];

const nav = [
  ["Produits", "/produits"], ["Modules", "/modules"], ["Secteurs", "/secteurs"], ["Avantages", "/avantages"], ["Abonnements", "/abonnements"], ["Ressources", "/documentation"],
];

const contact = {
  phoneLabel: "+243 981 863 765",
  phoneHref: "tel:+243981863765",
  email: "contact@bomoi.cd",
  youtube: "https://www.youtube.com/@bomoi-enterprise-tv-pg2eo",
  tiktok: "https://www.tiktok.com/@app.bomoi",
  facebook: "https://www.facebook.com/profile.php?id=61576485095267",
};

function SiteLink({ href, onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const internal=href.startsWith("/");
  return <a href={href} {...props} onClick={event=>{
    onClick?.(event);
    if(!internal||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||props.target)return;
    // Product pages load their own exported HTML and metadata on static hosts.
    if(href==="/produits"||href.startsWith("/produits/")||location.pathname==="/produits"||location.pathname.startsWith("/produits/"))return;
    event.preventDefault();
    window.dispatchEvent(new CustomEvent("bomoi:navigate",{detail:href}));
  }}/>;
}

function SocialLinks(){const networks=[{name:"YouTube",url:contact.youtube,icon:"/social-youtube.svg",className:"youtube"},{name:"TikTok",url:contact.tiktok,icon:"/social-tiktok.svg",className:"tiktok"},{name:"Facebook",url:contact.facebook,icon:"/social-facebook.svg",className:"facebook"}];return <div className="social-links" aria-label="Réseaux sociaux de Bomoi">{networks.map(network=><SiteLink className={`social-link ${network.className}`} href={network.url} target="_blank" rel="noreferrer" key={network.name}><span className="social-icon"><img src={network.icon} alt=""/></span><span>{network.name}</span><b aria-hidden="true">↗</b></SiteLink>)}</div>}

function Icon({ name }: { name: IconName }) {
  const chars: Record<IconName, string> = { stock: "◇", sales: "↗", accounting: "₣", multi: "▦", mobile: "▯", api: "⌘", report: "⌁", users: "◎" };
  return <span className={`icon icon-${name}`} aria-hidden="true">{chars[name]}</span>;
}

function AnimatedBrandLogo() {
  return <span className="brand-logo-wrapper" aria-hidden="true">
    <span className="brand-logo-glow" />
    <span className="brand-logo-ring brand-logo-ring-primary" />
    <span className="brand-logo-ring brand-logo-ring-secondary" />
    <span className="brand-logo-orbit"><span className="brand-logo-particle" /></span>
    <span className="brand-logo-orbit brand-logo-orbit-reverse"><span className="brand-logo-particle brand-logo-particle-small" /></span>
    <span className="brand-logo-surface"><img className="brand-logo" src="/bomoi-logo.png" alt="" /></span>
  </span>;
}

const siteLanguages = [
  { code: "fr", flag: "🇫🇷", name: "Français" },
  { code: "en", flag: "🇬🇧", name: "English" },
  { code: "ln", flag: "🇨🇩", name: "Lingála" },
  { code: "pt", flag: "🇵🇹", name: "Português" },
  { code: "es", flag: "🇪🇸", name: "Español" },
  { code: "ar", flag: "🇸🇦", name: "العربية" },
  { code: "de", flag: "🇩🇪", name: "Deutsch" },
];

const originalText=new WeakMap<Text,string>();
const originalAttributes=new WeakMap<Element,Record<string,string>>();
const translatableAttributes=["placeholder","aria-label","title"];

function translateDocument(language:string){
  const root=document.querySelector(".site");if(!root)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node:Node|null;
  while((node=walker.nextNode())){const textNode=node as Text;const parent=textNode.parentElement;if(!parent||parent.closest(".notranslate,script,style"))continue;const original=originalText.get(textNode)??textNode.data;originalText.set(textNode,original);const value=original.trim();if(!value)continue;const translated=i18n.t(value,{lng:language,defaultValue:value});const next=original.replace(value,translated);if(textNode.data!==next)textNode.data=next}
  root.querySelectorAll<HTMLElement>("[placeholder],[aria-label],[title]").forEach(element=>{if(element.closest(".notranslate"))return;const saved=originalAttributes.get(element)??{};translatableAttributes.forEach(attribute=>{const current=element.getAttribute(attribute);if(current&&!saved[attribute])saved[attribute]=current;const original=saved[attribute];if(original)element.setAttribute(attribute,i18n.t(original,{lng:language,defaultValue:original}))});originalAttributes.set(element,saved)});
}

function LanguageSelector() {
  const [language,setLanguage]=useState("fr");
  const applyLanguage=(next:string)=>{
    setLanguage(next);localStorage.setItem("bomoi-language",next);document.documentElement.lang=next;document.documentElement.dir=next==="ar"?"rtl":"ltr";void i18n.changeLanguage(next).then(()=>translateDocument(next));
  };
  useEffect(()=>{
    const supported=siteLanguages.map(item=>item.code);const browserLanguage=navigator.language.split("-")[0];const initial=localStorage.getItem("bomoi-language")||((supported.includes(browserLanguage))?browserLanguage:"fr");setLanguage(initial);document.documentElement.lang=initial;document.documentElement.dir=initial==="ar"?"rtl":"ltr";
    void i18n.changeLanguage(initial).then(()=>translateDocument(initial));const observer=new MutationObserver(()=>translateDocument(i18n.language));const root=document.querySelector(".site");if(root)observer.observe(root,{subtree:true,childList:true,characterData:true});return()=>observer.disconnect();
  },[]);
  return <div className="language-control notranslate" translate="no"><label><span className="sr-only">Langue du site</span><select value={language} onChange={event=>applyLanguage(event.target.value)} aria-label="Choisir la langue du site">{siteLanguages.map(item=><option value={item.code} key={item.code}>{item.flag} {item.name}</option>)}</select></label></div>;
}

function Header({ theme, setTheme, route }: { theme: string; setTheme: (v: string) => void; route: string }) {
  const [open, setOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);
  const [downloadsOpen, setDownloadsOpen] = useState(false);
  useEffect(()=>{setOpen(false);setDocsOpen(false);setDownloadsOpen(false)},[route]);
  const isActive=(href:string)=>href==="/documentation"?(route==="/documentation"||["/actualites","/notes-de-version","/faq"].includes(route)):route===href;
  return <header className="header"><div className="nav-wrap">
    <SiteLink className="brand" href="/" aria-label="Bomoi, accueil"><AnimatedBrandLogo/><span>Bomoi</span></SiteLink>
    <nav className={open ? "main-nav open" : "main-nav"} aria-label="Navigation principale">
      {nav.map(([label, href]) => <SiteLink className={isActive(href)?"active":""} aria-current={isActive(href)?"page":undefined} key={href} href={href}>{label}</SiteLink>)}
      <div className="docs-dropdown" onKeyDown={event=>{if(event.key==="Escape")setDocsOpen(false)}} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node))setDocsOpen(false)}}>
        <button className={route.startsWith("/documentation/bomoi-")?"docs-trigger active":"docs-trigger"} aria-expanded={docsOpen} aria-controls="docs-submenu" onClick={()=>{setDocsOpen(!docsOpen);setDownloadsOpen(false)}}>Docs <span aria-hidden="true">⌄</span></button>
        {docsOpen && <div id="docs-submenu" className="docs-submenu"><SiteLink href="/documentation/bomoi-exchange-pos">Bomoi Exchange POS<small>Guide du change sur mobile</small></SiteLink><SiteLink href="/documentation/bomoi-stock-client" aria-current={route.startsWith("/documentation/bomoi-stock-client")?"page":undefined}>Bomoi Stock Client<small>Guide de l’application client</small></SiteLink><SiteLink href="/documentation/bomoi-pos" aria-current={route.startsWith("/documentation/bomoi-pos")?"page":undefined}>Bomoi Stock POS<small>Application mobile</small></SiteLink><SiteLink href="/documentation/bomoi-erp" aria-current={route.startsWith("/documentation/bomoi-erp")?"page":undefined}>Bomoi - ERP<small>Application web</small></SiteLink></div>}
      </div>
      <div className="docs-dropdown" onKeyDown={event=>{if(event.key==="Escape")setDownloadsOpen(false)}} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node))setDownloadsOpen(false)}}>
        <button className={route.startsWith("/telechargements")?"docs-trigger active":"docs-trigger"} aria-expanded={downloadsOpen} aria-controls="downloads-submenu" onClick={()=>{setDownloadsOpen(!downloadsOpen);setDocsOpen(false)}}>Téléchargements <span aria-hidden="true">⌄</span></button>
        {downloadsOpen && <div id="downloads-submenu" className="docs-submenu"><SiteLink href="/telechargements">Toutes les applications<small>Applications et manuels utilisateurs</small></SiteLink><SiteLink href="/telechargements/bomoi-exchange-pos" aria-current={route==="/telechargements/bomoi-exchange-pos"?"page":undefined}>Bomoi Exchange POS<small>Installer l’application de change</small></SiteLink><SiteLink href="/telechargements/bomoi-stock-client" aria-current={route==="/telechargements/bomoi-stock-client"?"page":undefined}>Bomoi Stock Client<small>Installer l’application client</small></SiteLink><SiteLink href="/telechargements/bomoi-pos" aria-current={route==="/telechargements/bomoi-pos"?"page":undefined}>Bomoi Stock POS<small>Installer l’application</small></SiteLink></div>}
      </div>
      <SiteLink className={route==="/actualites"?"mobile-only active":"mobile-only"} aria-current={route==="/actualites"?"page":undefined} href="/actualites">Actualités</SiteLink><SiteLink className={route==="/contact"?"mobile-only active":"mobile-only"} aria-current={route==="/contact"?"page":undefined} href="/contact">Contact</SiteLink><SiteLink className="mobile-only" href="https://app.bomoi.cd/login">Connectez-vous ↗</SiteLink>
    </nav>
    <div className="nav-actions">
      <LanguageSelector/>
      <button className="theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={`Activer le mode ${theme === "dark" ? "clair" : "sombre"}`}><span>{theme === "dark" ? "☀" : "☾"}</span></button>
      <SiteLink className="login-link" href="https://app.bomoi.cd/login">Connectez-vous</SiteLink>
      <SiteLink className="btn btn-small" href="/demonstration">Démonstration</SiteLink>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Ouvrir le menu">{open ? "×" : "☰"}</button>
    </div>
  </div></header>;
}

type BuildInfo = { version: string; commit: string; target: string; builtAt: string };

function Footer() {
  const [buildInfo,setBuildInfo]=useState<BuildInfo|null>(null);
  useEffect(()=>{fetch("/build-info.json",{cache:"no-store"}).then(response=>response.ok?response.json():null).then(info=>info&&setBuildInfo(info)).catch(()=>undefined)},[]);
  const deployedAt=buildInfo?new Intl.DateTimeFormat("fr-FR",{dateStyle:"short",timeStyle:"medium",timeZone:"Africa/Kinshasa"}).format(new Date(buildInfo.builtAt)):null;
  return <footer><div className="footer-grid">
    <div><SiteLink className="brand" href="/"><AnimatedBrandLogo/><span>Bomoi</span></SiteLink><p>L’ERP moderne qui relie vos équipes, vos sites et vos opérations.</p><div className="footer-contact"><SiteLink href={contact.phoneHref}>{contact.phoneLabel}</SiteLink><SiteLink href={`mailto:${contact.email}`}>{contact.email}</SiteLink></div><SocialLinks/></div>
    <div><h4>Produits</h4><SiteLink href="/produits">Nos logiciels</SiteLink><SiteLink href="/modules">Modules</SiteLink><SiteLink href="/secteurs">Secteurs</SiteLink><SiteLink href="/avantages">Avantages</SiteLink><SiteLink href="/abonnements">Abonnements</SiteLink><SiteLink href="/demonstration">Démonstration</SiteLink></div>
    <div><h4>Ressources</h4><SiteLink href="/telechargements">Toutes les applications Android</SiteLink><SiteLink href="/telechargements/bomoi-exchange-pos">Bomoi Exchange POS</SiteLink><SiteLink href="/telechargements/bomoi-stock-client">Application BS Client</SiteLink><SiteLink href="/documentation/bomoi-stock-client">Guide de l’espace client</SiteLink><SiteLink href="/telechargements/bomoi-pos">Application Bomoi Stock POS</SiteLink><SiteLink href="/documentation">Documentation</SiteLink><SiteLink href="/documentation/bomoi-pos">Bomoi Stock POS</SiteLink><SiteLink href="/documentation/bomoi-erp">Bomoi - ERP</SiteLink><SiteLink href="/actualites">Actualités</SiteLink><SiteLink href="/notes-de-version">Notes de version</SiteLink><SiteLink href="/faq">Questions fréquentes</SiteLink></div>
    <div><h4>Bomoi</h4><SiteLink href="/a-propos">À propos</SiteLink><SiteLink href="/partenaires">Partenaires</SiteLink><SiteLink href="/contact">Contact</SiteLink><SiteLink href="/confidentialite">Confidentialité</SiteLink><SiteLink href="/confidentialite/stock-pos">Confidentialité Stock POS</SiteLink><SiteLink href="/confidentialite/exchange-pos">Confidentialité Exchange POS</SiteLink><SiteLink href="/confidentialite/sigpec-mobile/">Confidentialité SIGPEC Mobile</SiteLink><SiteLink href="/conditions-utilisation/bomoi-tontine/">Conditions Bomoi Tontine</SiteLink><SiteLink href="/conditions-utilisation/exchange-pos">Conditions Exchange POS</SiteLink><SiteLink href="/conditions-utilisation/stock-pos">Conditions Stock POS</SiteLink><SiteLink href="/commentaires/bs-client">Commentaires BS Client</SiteLink><SiteLink href="/suppression-compte/bs-client">Suppression du compte BS Client</SiteLink></div>
  </div><div className="footer-bottom"><span>© 2026 Bomoi. Tous droits réservés.</span><span>Conçu pour les entreprises qui avancent.</span>{buildInfo&&<span className="build-info" title={`${buildInfo.target} · Commit ${buildInfo.commit} · ${buildInfo.builtAt}`}>{buildInfo.version} du {deployedAt}</span>}</div></footer>;
}

function Dashboard() {
  return <div className="dashboard-wrap" aria-label="Aperçu du tableau de bord Bomoi"><div className="glow" />
    <div className="dashboard">
      <div className="dash-side"><img className="mini-logo" src="/bomoi-logo.png" alt=""/>{["Tableau de bord", "Ventes", "Achats", "Stocks", "Finances", "Rapports"].map((x,i)=><span className={i===0?"active":""} key={x}>{i===0?"▦":"○"} {x}</span>)}</div>
      <div className="dash-main"><div className="dash-head"><strong>Tableau de bord</strong><span>Tous les sites⌄</span></div>
        <div className="kpi-grid"><div className="kpi"><small>Chiffre d’affaires</small><b>124,8 M FC</b><em>↗ 18,6 %</em><div className="spark">⌁⌁╱⌁╱</div></div><div className="kpi"><small>Stock disponible</small><b>68%</b><div className="donut" /></div><div className="kpi"><small>Commandes</small><b>1 243</b><em>↗ 12,4 %</em><div className="bars"><i/><i/><i/><i/><i/></div></div><div className="kpi"><small>Trésorerie</small><b>38,6 M FC</b><em>↗ 15,8 %</em><div className="spark violet">⌁╱⌁⌁╱</div></div></div>
        <div className="chart"><span>Évolution du chiffre d’affaires</span><div className="chart-lines"><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="chart-labels"><small>Jan.</small><small>Fév.</small><small>Mars</small><small>Avr.</small><small>Mai</small></div></div>
      </div>
    </div>
  </div>;
}

const benefits = [
  ["Une seule source de vérité", "Stocks, ventes, finances et opérations sont synchronisés dans un même environnement."],
  ["Conçu pour le multisite", "Gardez une vue consolidée tout en respectant l’autonomie de chaque site."],
  ["Décisions plus rapides", "Analysez vos indicateurs sans attendre la compilation manuelle de plusieurs fichiers."],
  ["Contrôle et traçabilité", "Suivez les actions, les validations et les mouvements sensibles de bout en bout."],
  ["Adapté à votre croissance", "Ajoutez progressivement des utilisateurs, sites et modules selon vos besoins."],
  ["Accessible partout", "Travaillez depuis le web ou Bomoi Sales Mobile, selon le rôle de chaque équipe."],
];

const sectors = ["Commerces & supermarchés", "Distribution", "Pharmacies", "Dépôts & entrepôts", "Entreprises multisites", "Organisations & projets"];
const trustedPartners = [
  { name: "Congo Build", logo: "/partner-congo-build.jpeg", tone: "dark", sector: "Construction", strength: "Gestion", strengthLabel: "Centralisée", scope: "Suivi", scopeLabel: "En temps réel" },
  { name: "Cure Pharma", logo: "/partner-cure-pharma.png", tone: "light", sector: "Pharmacie & santé", strength: "Stocks", strengthLabel: "Maîtrisés", scope: "Traçabilité", scopeLabel: "Renforcée" },
];

function TrustedPartnersSlider(){
  const [active,setActive]=useState(0);
  const [visible,setVisible]=useState(4);
  useEffect(()=>{const media=matchMedia("(max-width:760px)");const update=()=>setVisible(media.matches?2:4);update();media.addEventListener("change",update);return()=>media.removeEventListener("change",update)},[]);
  const maxIndex=Math.max(0,trustedPartners.length-visible);
  useEffect(()=>setActive(current=>Math.min(current,maxIndex)),[maxIndex]);
  const previous=()=>setActive(current=>Math.max(0,current-1));
  const next=()=>setActive(current=>Math.min(maxIndex,current+1));
  return <section className="logos-strip trust-carousel" aria-labelledby="trusted-title" onKeyDown={event=>{if(event.key==="ArrowLeft")previous();if(event.key==="ArrowRight")next()}}>
    <div className="trust-carousel-head"><div><span className="eyebrow" id="trusted-title">ILS NOUS FONT CONFIANCE</span><h2>Des entreprises qui avancent avec Bomoi</h2></div><span className="trust-count" aria-live="polite">{trustedPartners.length} partenaires</span></div>
    <div className="trust-slider-window"><div className="trust-slider-track" style={{transform:`translateX(-${active*(100/visible)}%)`,"--visible-partners":visible} as CSSProperties}>{trustedPartners.map(partner=><figure className={`partner-logo-card trust-story-card ${partner.tone}`} key={partner.name}><img src={partner.logo} alt={`Univers de ${partner.name}`}/><figcaption><span className="trust-story-sector">{partner.sector}</span><div className="trust-story-copy"><h3>{partner.name}</h3><div className="trust-story-metrics"><span><b>{partner.strength}</b><small>{partner.strengthLabel}</small></span><span><b>{partner.scope}</b><small>{partner.scopeLabel}</small></span></div></div></figcaption></figure>)}</div></div>
    <div className="trust-controls"><button type="button" onClick={previous} disabled={active===0} aria-label="Partenaires précédents">← <span>Précédent</span></button><div className="trust-dots" aria-label="Position du carrousel">{Array.from({length:maxIndex+1},(_,index)=><button type="button" className={index===active?"active":""} onClick={()=>setActive(index)} aria-label={`Position ${index+1}`} aria-current={index===active?"true":undefined} key={index}/>)}</div><button type="button" onClick={next} disabled={active===maxIndex} aria-label="Partenaires suivants"><span>Suivant</span> →</button></div>
  </section>;
}

const productScreens = [
  {src:"/bomoi-cashflow.jpg", title:"Tendances et trésorerie", text:"Analysez les entrées de fonds et les performances quotidiennes."},
  {src:"/bomoi-deliveries.jpg", title:"Commandes et livraisons", text:"Comparez les quantités commandées, livrées et restantes."},
  {src:"/bomoi-stock.jpg", title:"Mouvements de stock", text:"Retrouvez chaque opération, article et transaction dans un journal précis."},
  {src:"/bomoi-accounting.jpg", title:"Comptabilité intégrée", text:"Consultez vos balances et rapports financiers dans le même espace."},
  {src:"/bomoi-balance-sheet.jpg", title:"Bilan comptable", text:"Comparez l’actif et le passif et vérifiez immédiatement l’équilibre de votre situation patrimoniale."},
  {src:"/bomoi-inventory.jpg", title:"Inventaire détaillé", text:"Contrôlez les quantités physiques, les écarts et la valeur de chaque groupe d’articles."},
  {src:"/bomoi-login.jpg", title:"Connexion sécurisée", text:"Accédez simplement à votre espace de travail Bomoi."},
];

function ProductShowcase(){return <section className="section product-showcase" aria-labelledby="product-showcase-title"><div className="section-heading"><div><span className="eyebrow">LE VRAI BOMOI</span><h2 id="product-showcase-title">Votre activité, clairement devant vous.</h2></div><p>Découvrez l’interface réellement utilisée pour piloter les ventes, les stocks, les livraisons et la comptabilité.</p></div><div className="product-gallery">{productScreens.map((screen,index)=><figure className={index===0?"product-screen featured":"product-screen"} key={screen.title}><div className="screen-browser" aria-hidden="true"><i/><i/><i/></div><img src={screen.src} alt={`Interface Bomoi — ${screen.title}`} loading="lazy"/><figcaption><span>0{index+1}</span><div><h3>{screen.title}</h3><p>{screen.text}</p></div></figcaption></figure>)}</div></section>}

function HomePage() {
  return <>
    <section className="hero"><div className="hero-grid"><div className="hero-copy"><span className="eyebrow">ERP MODERNE · MULTISITE</span><h1>Pilotez toute votre entreprise, <span>simplement.</span></h1><p>Bomoi centralise vos stocks, ventes, achats, finances et opérations multisites dans une plateforme claire, rapide et sécurisée.</p><div className="hero-actions"><SiteLink className="btn" href="/demonstration">Demander une démonstration</SiteLink><SiteLink className="btn secondary" href="/modules">Découvrir les modules</SiteLink></div><div className="trust-row"><span>◉ <b>Sécurisé</b></span><span>ϟ <b>Rapide</b></span><span>▦ <b>Multisite</b></span><span>☁ <b>Accessible</b></span></div></div><figure className="hero-product"><div className="screen-browser" aria-hidden="true"><i/><i/><i/><span>app.bomoi.cd</span></div><img src="/bomoi-dashboard.jpg" alt="Tableau de bord réel de Bomoi"/><figcaption>Tableau de bord Bomoi · Vue opérationnelle</figcaption></figure></div></section>
    <TrustedPartnersSlider />
    <section className="section"><div className="section-heading"><div><span className="eyebrow">UN ERP COMPLET</span><h2>Tout ce qu’il faut pour mieux gérer.</h2></div><p>Des modules reliés entre eux pour suivre l’activité sans multiplier les outils ni ressaisir les mêmes données.</p></div><div className="feature-grid">{modules.slice(0,6).map(m=><SiteLink className="feature-card" href="/modules" key={m.title}><Icon name={m.icon}/><h3>{m.title}</h3><p>{m.desc}</p><span>Explorer <b>→</b></span></SiteLink>)}</div><div className="center"><SiteLink className="text-link" href="/modules">Voir les fonctionnalités →</SiteLink></div></section>
    <section className="section split-section"><div><span className="eyebrow">UNE VUE À 360°</span><h2>Vos chiffres deviennent des décisions.</h2><p>Bomoi relie les données de chaque service. Vous disposez d’une vision fiable des ventes, du stock, des créances et de la trésorerie, au moment où vous en avez besoin.</p><ul className="check-list"><li>Indicateurs actualisés en temps réel</li><li>Rapports détaillés par site, article ou période</li><li>Contrôle des accès selon les responsabilités</li></ul><SiteLink className="btn secondary" href="/avantages">Pourquoi choisir Bomoi</SiteLink></div><figure className="real-workspace-shot"><img src="/bomoi-workspace.jpg" alt="Espace de travail réel dans Bomoi" loading="lazy"/><figcaption>Un espace centralisé pour toute votre équipe.</figcaption></figure></section>
    <ProductShowcase />
    <section className="section"><div className="section-heading"><div><span className="eyebrow">POUR VOTRE SECTEUR</span><h2>Bomoi s’adapte à votre réalité.</h2></div><p>Une base commune, configurée selon vos flux, vos équipes et votre organisation.</p></div><div className="sector-grid">{sectors.map((s,i)=><SiteLink href="/secteurs" key={s}><span>0{i+1}</span><h3>{s}</h3><b>→</b></SiteLink>)}</div></section>
    <section className="section benefits-section"><div className="section-heading"><div><span className="eyebrow">LES AVANTAGES BOMOI</span><h2>Moins de friction. Plus de maîtrise.</h2></div></div><div className="benefit-grid">{benefits.slice(0,4).map(([t,d],i)=><article key={t}><span>0{i+1}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
    <YouTubeSection />
    <NewsPreview />
    <CTA />
  </>;
}

function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) { return <section className="page-hero"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{intro}</p></section>; }
function CTA() { return <section className="cta"><div><span className="eyebrow">PRÊT À AVANCER ?</span><h2>Voyez Bomoi à l’œuvre.</h2><p>Parlez-nous de votre activité. Notre équipe vous présentera les modules les plus adaptés à vos besoins.</p></div><div><SiteLink className="btn light" href="/demonstration">Demander une démonstration</SiteLink><SiteLink className="btn ghost" href="/contact">Contacter l’équipe</SiteLink></div></section>; }

function YouTubeSection() {
  const channelUrl = "https://www.youtube.com/channel/UCMQzyOcNp6RJ2VWz-s_i-BQ";
  return <section className="section youtube-section" aria-labelledby="youtube-title">
    <div className="youtube-copy">
      <span className="eyebrow">BOMOI SUR YOUTUBE</span>
      <h2 id="youtube-title">Découvrez notre dernière vidéo.</h2>
      <p>Conseils, démonstrations et nouveautés : suivez Bomoi en vidéo et restez au plus près de nos évolutions.</p>
      <SiteLink className="btn youtube-button" href={channelUrl} target="_blank" rel="noreferrer">Voir la chaîne YouTube <span aria-hidden="true">↗</span></SiteLink>
    </div>
    <div className="youtube-player">
      <iframe
        src="https://www.youtube-nocookie.com/embed/videoseries?list=UUMQzyOcNp6RJ2VWz-s_i-BQ"
        title="Dernière vidéo publiée sur la chaîne YouTube de Bomoi"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  </section>;
}

function ProductCard({ product }: { product: Product }) {
  const mobileApp = mobileApplications.find(app => product.application === `/telechargements/${app.id}`);
  return <article className="product-card catalog-card">
    <SiteLink className="catalog-image" href={`/produits/${product.slug}`} tabIndex={-1} aria-hidden="true"><img src={product.image} alt="" loading="lazy" width="880" height="587"/></SiteLink>
    <div className="catalog-card-content"><span className="eyebrow">{product.category}</span><h3><SiteLink href={`/produits/${product.slug}`}>{product.name}</SiteLink></h3><p>{product.intro}</p>
      <ul className="check-list">{product.highlights.map(item => <li key={item}>{item}</li>)}</ul>
      <SiteLink className="btn secondary" href={`/produits/${product.slug}`} aria-label={`Découvrir ${product.name}`}>Découvrir le produit <span aria-hidden="true">→</span></SiteLink>
      {mobileApp?.googlePlayUrl && <SiteLink className="btn catalog-store-link" href={mobileApp.googlePlayUrl} target="_blank" rel="noopener noreferrer" aria-label={`Télécharger ${product.name} sur Google Play`}>Télécharger sur Google Play ↗</SiteLink>}
    </div>
  </article>;
}

function ProductsPage() {
  return <><PageHero eyebrow="L’ENVIRONNEMENT BOMOI" title="Un produit pour chaque métier. Une même vision de votre activité." intro="Bomoi Web réunit des espaces métier distincts. Choisissez les produits adaptés à votre organisation et prolongez les usages sur mobile, pour vos équipes comme pour vos clients."/>
    <section className="section ecosystem-platform" aria-labelledby="web-platform-title"><div><span className="eyebrow">VOTRE POINT D’ENTRÉE</span><h2 id="web-platform-title">Bomoi Web</h2><p>Retrouvez vos entreprises et vos produits dans un environnement commun. Chaque espace garde ses fonctions, ses données et ses permissions.</p><div className="ecosystem-chips"><span>Accès par responsabilité</span><span>Organisation multisite</span><span>Produits métier dédiés</span></div><SiteLink className="btn" href="/produits/bomoi-web">Découvrir Bomoi Web →</SiteLink></div><figure><img src="/bomoi-workspace.jpg" alt="Espace de travail Bomoi Web" width="1200" height="720"/><figcaption>Capture de l’espace de travail Bomoi.</figcaption></figure></section>
    <nav className="section catalog-nav" aria-label="Parcourir les produits"><SiteLink href="#produits-metier">Les produits métier <span>05</span></SiteLink><SiteLink href="#applications-mobiles">Les applications mobiles <span>03</span></SiteLink><SiteLink href="#produits-a-venir">À venir</SiteLink></nav>
    <section className="section catalog-section" id="produits-metier"><div className="section-heading"><div><span className="eyebrow">LES PRODUITS MÉTIER</span><h2>Des espaces conçus pour votre activité.</h2></div><p>Commerce, change, finances, projets ou cotisations : chaque produit répond à des besoins précis.</p></div><div className="product-catalog">{products.filter(product => product.kind === "module").map(product => <ProductCard key={product.slug} product={product}/>)}</div></section>
    <section className="section catalog-section mobile-catalog" id="applications-mobiles"><div className="section-heading"><div><span className="eyebrow">LES APPLICATIONS MOBILES</span><h2>Au comptoir, sur le terrain et côté client.</h2></div><p>Les applications prolongent Stock ou Exchange. Leurs fonctions et leurs accès dépendent du produit et du rôle de l’utilisateur.</p></div><div className="product-catalog">{products.filter(product => product.kind === "mobile").map(product => <ProductCard key={product.slug} product={product}/>)}</div><p className="catalog-availability">Retrouvez les guides et l’état de disponibilité sur la fiche de chaque application.</p></section>
    <section className="section upcoming-product" id="produits-a-venir"><div><span className="eyebrow">À VENIR</span><h2>Bomoi School</h2><p>L’espace scolaire Bomoi est à venir. Sa présentation publique sera complétée lorsque son périmètre sera annoncé.</p></div><SiteLink className="btn secondary" href="/documentation/bomoi-school">Consulter l’espace à venir →</SiteLink></section>
    <CTA/>
  </>;
}

function ProductDetailPage({product}:{product:Product}) {
  const mobileApp = mobileApplications.find(app => product.application === `/telechargements/${app.id}`);
  const related = product.related.map(slug => products.find(item => item.slug === slug)).filter((item): item is Product => !!item);
  return <><div className="section product-back"><SiteLink className="text-link" href="/produits">← Tous les produits</SiteLink></div>
    <section className="section product-detail-hero"><div><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><p>{product.intro}</p><div className="product-detail-actions">{mobileApp?.googlePlayUrl ? <SiteLink className="btn" href={mobileApp.googlePlayUrl} target="_blank" rel="noopener noreferrer">Télécharger sur Google Play ↗</SiteLink> : <SiteLink className="btn" href="/demonstration">Demander une démonstration</SiteLink>}{product.guide && <SiteLink className="btn secondary" href={product.guide}>Consulter le guide</SiteLink>}{product.application && <SiteLink className="text-link" href={product.application}>Disponibilité de l’application →</SiteLink>}</div></div><figure><img src={product.image} alt={product.imageAlt} width="880" height="587"/><figcaption>{product.imageCaption}</figcaption></figure></section>
    <section className="section product-audience"><span className="eyebrow">POUR QUI ?</span><p>{product.audience}</p><div className="ecosystem-chips">{product.highlights.map(item => <span key={item}>{item}</span>)}</div></section>
    <section className="section product-functions"><div className="section-heading"><div><span className="eyebrow">AU QUOTIDIEN</span><h2>Ce que vous pouvez faire avec {product.name}.</h2></div></div><div className="feature-grid">{product.features.map(([title,description],index) => <article className="feature-card product-feature" key={title}><span className="product-feature-index">{String(index + 1).padStart(2,"0")}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
    <section className="section product-workflow"><div className="section-heading"><div><span className="eyebrow">LE PARCOURS</span><h2>Une activité organisée, étape par étape.</h2></div></div><ol>{product.workflow.map(([title,description],index) => <li key={title}><span>{String(index+1).padStart(2,"0")}</span><h3>{title}</h3><p>{description}</p></li>)}</ol></section>
    {product.slug === "bomoi-stock" && <section className="section"><div className="section-heading"><div><span className="eyebrow">DANS LE LOGICIEL</span><h2>Des vues pour comprendre votre activité.</h2></div></div><div className="product-evidence-grid">{productScreens.filter(screen => ["Mouvements de stock", "Commandes et livraisons", "Comptabilité intégrée", "Inventaire détaillé"].includes(screen.title)).map(screen => <figure className="product-screen" key={screen.src}><img src={screen.src} alt={`Interface Bomoi Stock — ${screen.title}`} loading="lazy"/><figcaption><div><h3>{screen.title}</h3><p>{screen.text}</p></div></figcaption></figure>)}</div></section>}
    <section className="section product-conditions"><div><span className="eyebrow">ACCÈS ET UTILISATION</span><h2>Les repères pour votre organisation.</h2></div><ul>{product.conditions.map(condition => <li key={condition}>{condition}</li>)}</ul></section>
    {related.length > 0 && <section className="section catalog-section"><div className="section-heading"><div><span className="eyebrow">DANS LE MÊME ENVIRONNEMENT</span><h2>À découvrir aussi.</h2></div></div><div className="related-products">{related.map(item => <SiteLink href={`/produits/${item.slug}`} key={item.slug}><span>{item.category}</span><h3>{item.name}</h3><b>Découvrir →</b></SiteLink>)}</div></section>}
    <section className="cta"><div><h2>Parlons de votre projet avec {product.name}.</h2><p>Notre équipe vous présente le produit et vérifie avec vous les usages, les accès et la configuration adaptés à votre organisation.</p></div><SiteLink className="btn light" href="/demonstration">Demander une démonstration</SiteLink></section>
  </>;
}

function AboutPage() { return <><PageHero eyebrow="À PROPOS" title="Une gestion plus claire pour des entreprises plus fortes." intro="Bomoi est une plateforme ERP conçue pour aider les organisations à structurer leurs opérations, fiabiliser leurs données et grandir avec maîtrise."/><section className="section prose-grid"><div><h2>Notre raison d’être</h2><p>De nombreuses entreprises pilotent encore leurs activités avec des informations dispersées. Bomoi rassemble ces flux dans un environnement cohérent, adapté aux réalités des équipes et des organisations multisites.</p><p>Notre ambition est simple : rendre les outils de gestion avancés plus accessibles, plus lisibles et réellement utiles au quotidien.</p></div><div className="quote-card"><span>NOTRE VISION</span><blockquote>Faire de la donnée opérationnelle un levier de confiance, de performance et de croissance durable.</blockquote><small>Texte institutionnel provisoire — à valider</small></div></section><section className="section values"><h2>Ce qui guide Bomoi</h2><div className="feature-grid three">{[["Clarté","Une information compréhensible et exploitable."],["Fiabilité","Des données tracées, cohérentes et sécurisées."],["Proximité","Une solution pensée avec les réalités du terrain."]].map(([t,d])=><article className="feature-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></section><CTA/></>; }

function ModulesPage() { const groups=[...new Set(modules.map(m=>m.group))]; return <><PageHero eyebrow="FONCTIONNALITÉS MÉTIER" title="Une plateforme. Toute votre activité." intro="Retrouvez les grandes fonctions de gestion de Bomoi. Leur périmètre dépend du produit choisi et des accès de votre entreprise."/><section className="section module-catalog">{groups.map(g=><div className="module-group" key={g}><div><span>{g}</span><small>{modules.filter(m=>m.group===g).length} module(s)</small></div><div>{modules.filter(m=>m.group===g).map(m=><article key={m.title}><Icon name={m.icon}/><div><h3>{m.title}</h3><p>{m.desc}</p></div></article>)}</div></div>)}</section><CTA/></>; }

function SectorsPage() { const desc=["Centralisez ventes, stocks, caisses et points de vente.","Coordonnez commandes, approvisionnement et livraisons.","Suivez lots, péremptions, articles et mouvements sensibles.","Maîtrisez emplacements, quantités et traçabilité.","Comparez les performances et consolidez les données.","Gérez budgets, actifs, équipes et reporting opérationnel."]; return <><PageHero eyebrow="SECTEURS D’ACTIVITÉ" title="Une solution qui comprend vos opérations." intro="Bomoi s’adapte aux processus de chaque secteur sans perdre la cohérence d’une plateforme intégrée."/><section className="section sector-detail">{sectors.map((s,i)=><article key={s}><span>0{i+1}</span><div><h2>{s}</h2><p>{desc[i]}</p><ul><li>Configuration adaptée</li><li>Rapports par activité</li><li>Accès par responsabilité</li></ul></div></article>)}</section><CTA/></>; }

function AdvantagesPage() { return <><PageHero eyebrow="AVANTAGES" title="Travaillez avec des données fiables, partout." intro="Bomoi réduit les tâches répétitives, fluidifie la collaboration et donne aux responsables une vision consolidée de l’activité."/><section className="section"><div className="benefit-grid large">{benefits.map(([t,d],i)=><article key={t}><span>0{i+1}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section><section className="section comparison"><div><span className="eyebrow">AVANT BOMOI</span><h2>Fichiers dispersés, ressaisies et décisions tardives.</h2></div><div><span className="eyebrow">AVEC BOMOI</span><h2>Une information partagée, tracée et disponible.</h2></div></section><CTA/></>; }

function PricingPage() {
  const [userCount, setUserCount] = useState("3");
  const [categoryChoices, setCategoryChoices] = useState<Record<string, number>>({});
  const [requestUrl, setRequestUrl] = useState("");
  const selected = subscriptionQuote(Number(userCount));
  const priceLabel = selected?.total === null ? "À négocier" : `${selected?.total ?? "—"} USD / mois`;

  function chooseUsers(value: string) {
    setUserCount(value);
    const quote = subscriptionQuote(Number(value));
    if (quote && quote.users <= 50) setCategoryChoices(choices => ({ ...choices, [quote.name]: quote.users }));
    setRequestUrl("");
  }

  function prepareSubscription(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;
    const data = new FormData(event.currentTarget);
    const details = [
      "Bonjour Bomoi,",
      "",
      "Je souhaite finaliser une demande d’abonnement.",
      `Plan : ${selected.name}`,
      `Utilisateurs : ${selected.users}`,
      `Tarif par utilisateur / mois : ${selected.rate === null ? "à négocier" : `${selected.rate} USD`}`,
      `Abonnement mensuel : ${priceLabel}`,
      "Frais de mise en service : sur devis, à confirmer séparément.",
      `Entreprise : ${data.get("company")}`,
      `Responsable : ${data.get("name")}`,
      `E-mail : ${data.get("email")}`,
      `Téléphone : ${data.get("phone")}`,
      `Ville / Pays : ${data.get("location")}`,
      `Mode de paiement envisagé : ${data.get("paymentMethod")}`,
      `Nom du payeur : ${data.get("payerName")}`,
      `Téléphone ou référence du payeur : ${data.get("payerReference")}`,
      "",
      "Aucun paiement n’a encore été effectué.",
    ];
    setRequestUrl(`mailto:${contact.email}?subject=${encodeURIComponent(`Demande d’abonnement Bomoi — ${selected.name} — ${selected.users}`)}&body=${encodeURIComponent(details.join("\n"))}`);
  }

  return <>
    <PageHero eyebrow="PAR UTILISATEUR · PAR MOIS" title="Un abonnement à la taille de votre équipe." intro="À partir de 2 utilisateurs. Trois familles, un tarif déterminé uniquement par le nombre d’utilisateurs."/>
    <section className="section pricing-section">
      <div className="plan-grid">{planCategories.map(category => {
        const users = categoryChoices[category.name] ?? category.min;
        return <article className={category.popular ? "plan-card popular" : "plan-card"} key={category.name}>
          {category.popular && <span className="popular-badge">POPULAIRE</span>}
          <div className="plan-users" aria-hidden="true">●●●</div>
          <h2>{category.name}</h2>
          <p className="user-count">{category.range}</p>
          <div className="plan-price"><strong>{category.rate}</strong><span><b>USD</b>par utilisateur / mois</span></div>
          <p className="plan-desc">{category.desc}</p>
          <label className="plan-selector" htmlFor={`users-${category.name}`}>Nombre d’utilisateurs
            <select id={`users-${category.name}`} value={users} onChange={event => chooseUsers(event.target.value)}>
              {Array.from({ length: category.max - category.min + 1 }, (_, i) => category.min + i).map(count => <option key={count} value={count}>{count} utilisateurs — {count * category.rate} USD/mois</option>)}
            </select>
          </label>
          <SiteLink className={category.popular ? "btn" : "btn secondary"} href="#souscription" onClick={() => chooseUsers(String(users))}>Choisir {category.name}</SiteLink>
        </article>;
      })}</div>
      <div className="pricing-quote-link"><p>Plus de 50 utilisateurs ? Un tarif à négocier avec notre équipe.</p><SiteLink className="btn secondary" href="#souscription" onClick={() => chooseUsers("51")}>Discuter de mon projet</SiteLink></div>
      <section className="pricing-calculator" aria-labelledby="calculator-title">
        <div><span className="eyebrow">SIMULATEUR D’ABONNEMENT</span><h2 id="calculator-title">Combien pour votre équipe ?</h2><p>Le tarif du palier s’applique à tous les utilisateurs, dès le premier. Aucun supplément mensuel par site.</p><label htmlFor="calculator-users">Nombre d’utilisateurs</label><input id="calculator-users" type="number" min="2" step="1" value={userCount} onChange={event => chooseUsers(event.target.value)} aria-describedby="calculator-help"/><small id="calculator-help">Minimum : 2 utilisateurs. Au-delà de 50, tarif à négocier.</small></div>
        <div className="pricing-calculator-result" aria-live="polite" aria-atomic="true" key={userCount}>{selected ? <><span>{selected.name} · {selected.users} utilisateurs</span><strong>{priceLabel}</strong><p>{selected.rate === null ? "Contactez notre équipe pour définir votre tarif." : `${selected.users} utilisateurs × ${selected.rate} USD par utilisateur / mois`}</p><SiteLink className="btn" href="#souscription">{selected.rate === null ? "Demander un devis" : "Préparer ma demande"}</SiteLink></> : <p role="status">Saisissez un nombre entier d’au moins 2 utilisateurs.</p>}</div>
        <p className="pricing-threshold-note">À 30 utilisateurs, le tarif de toute l’équipe passe à 20 USD : 29 utilisateurs = 725 USD/mois ; 30 utilisateurs = 600 USD/mois.</p>
      </section>
      <div className="plans-included"><span>✓ Sans supplément mensuel par site</span><span>✓ Mises à jour régulières</span><span>✓ Sauvegardes automatiques</span><span>✓ Support dédié</span><span>✓ Accès partout, tout le temps</span><span>✓ Hébergement sécurisé</span></div>
      <aside className="acquisition-note" aria-labelledby="acquisition-title"><div className="acquisition-icon" aria-hidden="true">＋</div><div><span className="eyebrow">MISE EN SERVICE SUR MESURE</span><h2 id="acquisition-title">Un coût d’acquisition adapté à votre projet.</h2><p>Un coût initial s’ajoute à l’abonnement mensuel. Il est établi sur devis selon les besoins et la complexité du projet.</p><ul><li>Déploiement de la solution</li><li>Formation des équipes</li><li>Paramétrage personnalisé</li><li>Niveau de détail comptable retenu</li></ul></div></aside>
      <div className="billing-note"><div><span className="eyebrow">SÉCURISÉ · FIABLE · ÉVOLUTIF</span><h2>Tout ce qu’il faut pour avancer sereinement.</h2><p>Tous les plans incluent les mises à jour, la sauvegarde automatique et le support.</p></div><div><b>Facturation mensuelle</b><span>Sans engagement</span><span>Résiliez à tout moment</span></div></div>
    </section>
    <section className="section subscription-section" id="souscription">
      <div className="subscription-heading"><div><span className="eyebrow">SOUSCRIPTION</span><h2>Préparez votre abonnement.</h2><p>Renseignez les coordonnées de votre entreprise et du payeur. L’équipe Bomoi vous contactera pour confirmer l’activation.</p></div><ol aria-label="Étapes de souscription"><li className="done"><b>1</b>Plan</li><li className="active"><b>2</b>Coordonnées</li><li><b>3</b>Confirmation</li></ol></div>
      {requestUrl ? <div className="subscription-success"><span aria-hidden="true">✓</span><div><small>DEMANDE PRÊTE</small><h3>Aucune transaction n’a été effectuée.</h3><p>Vos coordonnées sont prêtes à être envoyées à l’équipe Bomoi. Vous pourrez confirmer le paiement avec elle dès qu’elle vous contacte.</p><div className="subscription-actions"><SiteLink className="btn" href={requestUrl}>Envoyer la demande par e-mail</SiteLink><button className="btn secondary" type="button" onClick={()=>setRequestUrl("")}>Modifier les coordonnées</button></div></div></div> :
      <form className="subscription-checkout" onSubmit={prepareSubscription}>
        <aside className="subscription-summary" aria-live="polite" aria-atomic="true" key={userCount}><span className="eyebrow">VOTRE CHOIX</span><h3>{selected?.name ?? "Votre équipe"}</h3><p>{selected ? `${selected.users} utilisateurs` : "Minimum : 2 utilisateurs"}</p><div><strong className={selected?.total === null ? "quote-price" : ""}>{selected?.total === null ? "À négocier" : selected?.total ?? "—"}</strong>{selected?.total !== null && <span><b>USD</b> / mois</span>}</div>{selected?.rate != null && <p className="subscription-rate">{selected.rate} USD par utilisateur / mois</p>}<ul><li>Mises à jour incluses</li><li>Sauvegarde automatique</li><li>Support Bomoi</li><li>Sans engagement</li></ul><small>Le montant mensuel et les frais d’acquisition sur devis seront confirmés par l’équipe Bomoi avant activation.</small></aside>
        <div className="subscription-form">
          <div className="form-section-title"><span>01</span><div><h3>Entreprise et responsable</h3><p>Les informations nécessaires pour créer votre dossier.</p></div></div>
          <div className="form-row"><label>Nombre d’utilisateurs<input name="users" type="number" min="2" step="1" required value={userCount} onChange={event => chooseUsers(event.target.value)}/></label><label>Nom de l’entreprise<input name="company" required autoComplete="organization" placeholder="Ex. Société Bomoi"/></label></div>
          <div className="form-row"><label>Nom du responsable<input name="name" required autoComplete="name" placeholder="Nom et prénom"/></label><label>Adresse e-mail<input name="email" type="email" required autoComplete="email" placeholder="nom@entreprise.cd"/></label></div>
          <div className="form-row"><label>Téléphone / WhatsApp<input name="phone" type="tel" required autoComplete="tel" placeholder="+243 ..."/></label><label>Ville et pays<input name="location" required autoComplete="address-level2" placeholder="Kinshasa, RDC"/></label></div>
          <div className="form-section-title payment-title"><span>02</span><div><h3>Coordonnées de paiement</h3><p>Choisissez le moyen que vous souhaitez utiliser après confirmation.</p></div></div>
          <fieldset className="payment-methods"><legend>Mode de paiement envisagé</legend>{["M-Pesa","Airtel Money","Orange Money","Virement bancaire"].map(method=><label key={method}><input type="radio" name="paymentMethod" value={method} required/><span>{method}</span></label>)}</fieldset>
          <div className="form-row"><label>Nom du payeur<input name="payerName" required autoComplete="name" placeholder="Titulaire du compte"/></label><label>Téléphone ou référence du payeur<input name="payerReference" required placeholder="Numéro Mobile Money ou référence"/></label></div>
          <div className="temporary-payment-note"><b>Paiement bientôt automatisé</b><p>Cette étape prépare uniquement votre demande. Aucun débit n’est réalisé et nous ne demandons jamais votre code PIN ni vos données de carte. Les API de paiement seront ajoutées ultérieurement.</p></div>
          <label className="subscription-consent"><input type="checkbox" required/><span>J’accepte d’être contacté par Bomoi pour confirmer l’abonnement et les modalités de paiement.</span></label>
          <button className="btn subscription-submit" type="submit" disabled={!selected}>Préparer ma demande <span aria-hidden="true">→</span></button>
        </div>
      </form>}
    </section>
    <section className="cta pricing-cta"><div><span className="eyebrow">BESOIN DE CONSEIL ?</span><h2>Trouvons le bon plan ensemble.</h2><p>Notre équipe vous aide à choisir l’abonnement adapté à votre organisation et à vos objectifs.</p></div><div><SiteLink className="btn light" href="tel:+243981863765">+243 981 863 765</SiteLink><SiteLink className="btn ghost" href="mailto:contact@bomoi.cd">contact@bomoi.cd</SiteLink></div></section>
  </>;
}

const news = [
  {date:"30 juillet 2026", tag:"Produit", title:"Nouveau : configuration sécurisée des webhooks", text:"Les entreprises peuvent désormais configurer leurs callbacks et signatures HMAC."},
  {date:"24 juillet 2026", tag:"Mobile", title:"Bomoi Sales Mobile entre en phase de préparation", text:"Une expérience de vente dédiée aux équipes Android et iOS."},
  {date:"18 juillet 2026", tag:"Stocks", title:"Des inventaires multisites plus précis", text:"Nouveaux filtres, validation multiple et rapports enrichis."},
];
function NewsPreview() { return <section className="section news-section"><div className="section-heading"><div><span className="eyebrow">ACTUALITÉS</span><h2>Les dernières évolutions.</h2></div><SiteLink className="text-link" href="/actualites">Toutes les actualités →</SiteLink></div><div className="news-grid">{news.map(n=><article key={n.title}><div className="news-image"><span>Visuel à fournir</span></div><small>{n.tag} · {n.date}</small><h3>{n.title}</h3><p>{n.text}</p><SiteLink href="/actualites">Lire l’article →</SiteLink></article>)}</div></section>; }
function NewsPage() { return <><PageHero eyebrow="ACTUALITÉS" title="La vie et les évolutions de Bomoi." intro="Retrouvez les nouveautés produit, conseils pratiques et informations de l’écosystème Bomoi."/><section className="section news-grid all">{[...news,...news.map((n,i)=>({...n,title:["Mieux piloter ses tournées de livraison","Comprendre le stock disponible","Les tableaux de bord au service des décisions"][i],tag:"Conseils"}))].map((n,i)=><article key={i}><div className="news-image"><span>Visuel éditorial {i+1}</span></div><small>{n.tag} · {n.date}</small><h3>{n.title}</h3><p>{n.text}</p><SiteLink href="#">Lire l’article →</SiteLink></article>)}</section></>; }

function ReleasesPage() { const releases=[{v:"2.10.113",d:"30 juillet 2026",items:["Configuration des webhooks par entreprise","Signature HMAC des callbacks","Améliorations de fiabilité des opérations"]},{v:"2.10.112",d:"27 juillet 2026",items:["Inventaires multisites et validation multiple","Rapports PDF et Excel enrichis","Optimisation des mouvements de stock"]},{v:"2.10.111",d:"18 juillet 2026",items:["Nouveaux rapports commandes et livraisons","Améliorations du thème sombre","Corrections de performance"]}]; return <><PageHero eyebrow="NOTES DE VERSION" title="Bomoi évolue, version après version." intro="Consultez les nouveautés, améliorations et corrections livrées dans chaque version."/><section className="section releases">{releases.map((r,i)=><article key={r.v}><div><span className="version">v{r.v}</span><time>{r.d}</time>{i===0&&<b>Version actuelle</b>}</div><ul>{r.items.map(x=><li key={x}>{x}</li>)}</ul></article>)}</section></>; }

function PartnersPage() { return <><PageHero eyebrow="PARTENAIRES & RÉFÉRENCES" title="Un écosystème fondé sur la confiance." intro="Bomoi grandit avec ses clients, partenaires d’implémentation et acteurs technologiques."/><section className="section partner-grid">{["Partenaire technologique","Client de référence","Partenaire intégrateur","Client multisite","Partenaire métier","Organisation partenaire"].map((x,i)=><article key={i}><div>LOGO</div><h3>{x} {String(i+1).padStart(2,"0")}</h3><p>Présentation officielle à compléter après validation du partenaire.</p></article>)}</section><section className="section partner-note"><h2>Devenir partenaire Bomoi</h2><p>Vous accompagnez des entreprises dans leur transformation, leur gestion ou leur infrastructure ? Construisons ensemble des solutions adaptées.</p><SiteLink className="btn" href="/contact">Parler à l’équipe</SiteLink></section></>; }

function DocumentationPage() { return <DocumentationHub />; }

function FormPage({type}:{type:"demo"|"contact"}) { const [sent,setSent]=useState(false); function submit(e:FormEvent){e.preventDefault();setSent(true)} const demo=type==="demo"; return <><PageHero eyebrow={demo?"DÉMONSTRATION":"CONTACT"} title={demo?"Découvrez Bomoi avec vos propres enjeux.":"Parlons de votre projet."} intro={demo?"Présentez-nous votre activité et recevez une démonstration adaptée à vos flux.":"Une question sur Bomoi, ses modules ou son déploiement ? Notre équipe vous répond."}/><section className="section form-layout"><div><h2>{demo?"Une présentation personnalisée":"Nous sommes à votre écoute"}</h2><p>{demo?"Pendant la démonstration, nous parcourrons les modules correspondant à votre secteur, vos sites et vos priorités.":"Appelez-nous, écrivez-nous ou retrouvez Bomoi sur les réseaux sociaux."}</p><ul className="check-list"><li>Échange sur vos processus actuels</li><li>Présentation des modules pertinents</li><li>Réponses à vos questions techniques</li></ul><div className="contact-card"><small>CONTACT DIRECT</small><SiteLink href={contact.phoneHref}><b>{contact.phoneLabel}</b></SiteLink><SiteLink href={`mailto:${contact.email}`}>{contact.email}</SiteLink><span>Kinshasa, République démocratique du Congo</span><div className="social-links"><SiteLink href={contact.youtube} target="_blank" rel="noreferrer">YouTube ↗</SiteLink><SiteLink href={contact.tiktok} target="_blank" rel="noreferrer">TikTok ↗</SiteLink><SiteLink href={contact.facebook} target="_blank" rel="noreferrer">Facebook ↗</SiteLink></div></div></div>{sent?<div className="success"><span>✓</span><h2>Demande enregistrée</h2><p>Merci. Dans la version finale, cette demande sera transmise à l’équipe Bomoi.</p><button className="btn" onClick={()=>setSent(false)}>Nouvelle demande</button></div>:<form onSubmit={submit}><div className="form-row"><label>Prénom et nom<input required placeholder="Votre nom"/></label><label>Entreprise<input required placeholder="Nom de l’entreprise"/></label></div><div className="form-row"><label>Adresse e-mail<input required type="email" placeholder="vous@entreprise.com"/></label><label>Téléphone<input placeholder="+243 ..."/></label></div>{demo&&<div className="form-row"><label>Secteur<select defaultValue=""><option value="" disabled>Sélectionner</option>{sectors.map(s=><option key={s}>{s}</option>)}</select></label><label>Nombre de sites<select><option>1 site</option><option>2 à 5 sites</option><option>6 à 20 sites</option><option>Plus de 20 sites</option></select></label></div>}<label>Votre message<textarea required rows={5} placeholder={demo?"Décrivez brièvement votre activité et vos besoins...":"Comment pouvons-nous vous aider ?"}/></label><button className="btn" type="submit">{demo?"Envoyer ma demande":"Envoyer le message"}</button><small className="form-note">Formulaire de démonstration — connexion au service d’envoi à prévoir.</small></form>}</section></>; }

function FAQPage() { const qs=[["À quelles entreprises Bomoi s’adresse-t-il ?","Aux commerces, distributeurs, pharmacies, dépôts, entrepôts et organisations qui souhaitent centraliser leur gestion, y compris avec plusieurs sites."],["Peut-on utiliser seulement certains modules ?","Oui. La configuration peut être adaptée aux besoins actuels de l’entreprise et évoluer progressivement."],["Bomoi fonctionne-t-il sur mobile ?","L’interface web s’adapte aux petits écrans. Stock POS, Exchange POS et BS Client prolongent les usages sur mobile ; consultez leurs fiches pour les fonctions et la disponibilité."],["Les droits des utilisateurs sont-ils configurables ?","Oui. Les rôles et permissions permettent de contrôler l’accès aux fonctions et opérations sensibles."],["Bomoi propose-t-il une API ?","Oui. Des API et mécanismes d’intégration permettent de relier Bomoi à d’autres services."],["Comment obtenir une démonstration ?","Remplissez le formulaire de démonstration. L’équipe Bomoi vous contactera pour comprendre votre contexte."]]; return <><PageHero eyebrow="QUESTIONS FRÉQUENTES" title="Les réponses à vos premières questions." intro="Tout ce qu’il faut savoir avant de découvrir Bomoi plus en détail."/><section className="section faq">{qs.map(([q,a],i)=><details key={q} open={i===0}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</section><CTA/></>; }

function WhatsAppButton() {
  const message = encodeURIComponent("Bonjour Bomoi, je souhaite obtenir plus d’informations sur vos solutions.");
  return <SiteLink className="whatsapp-float" href={`https://wa.me/243981863765?text=${message}`} target="_blank" rel="noreferrer" aria-label="Discuter avec Bomoi sur WhatsApp">
    <span className="whatsapp-icon" aria-hidden="true">WA</span><span className="whatsapp-label"><b>Besoin d’aide ?</b><small>Écrivez-nous sur WhatsApp</small></span>
  </SiteLink>;
}

function BackToTopButton() {
  const [visible,setVisible]=useState(false);
  useEffect(()=>{const update=()=>setVisible(scrollY>500);update();addEventListener("scroll",update,{passive:true});return()=>removeEventListener("scroll",update)},[]);
  const backToTop=()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  return <button type="button" className={visible?"back-to-top visible":"back-to-top"} onClick={backToTop} aria-label="Retour en haut de la page" title="Retour en haut"><span aria-hidden="true">↑</span></button>;
}

function PrivacyPage() { return <><PageHero eyebrow="CONFIDENTIALITÉ" title="Politique de confidentialité." intro="Cette page décrit provisoirement les principes de traitement des données du site public Bomoi."/><section className="section legal"><p>Consultez la <SiteLink className="text-link" href="/confidentialite/bomoi-tontine/">politique de confidentialité de Bomoi Tontine</SiteLink>.</p><p>Pour SIGPEC Mobile, consultez la <SiteLink className="text-link" href="/confidentialite/sigpec-mobile/">politique de confidentialité de SIGPEC Mobile</SiteLink>.</p><p>Pour Exchange POS, consultez la <SiteLink className="text-link" href="/confidentialite/exchange-pos/">politique de confidentialité de Bomoi Exchange POS</SiteLink>.</p><p>Pour Stock POS, consultez la <SiteLink className="text-link" href="/confidentialite/stock-pos">politique de confidentialité de Bomoi Stock POS</SiteLink>. Pour l’espace client, consultez la <SiteLink className="text-link" href="/confidentialite/bs-client">politique de confidentialité de BS Client</SiteLink>.</p><div className="callout warning"><b>Document provisoire</b><p>Le contenu devra être validé juridiquement avant la publication publique du site.</p></div><h2>1. Données collectées</h2><p>Le site pourra collecter les informations fournies volontairement dans les formulaires de contact et de démonstration : identité, coordonnées professionnelles, entreprise et message.</p><h2>2. Finalités</h2><p>Ces données seront utilisées pour répondre aux demandes, organiser des démonstrations, améliorer les services et assurer le suivi de la relation commerciale.</p><h2>3. Conservation et sécurité</h2><p>Les données seront conservées pendant une durée proportionnée à la finalité et protégées par des mesures organisationnelles et techniques adaptées.</p><h2>4. Vos droits</h2><p>Les modalités d’accès, de rectification ou de suppression seront précisées avec les coordonnées officielles du responsable du traitement.</p><h2>5. Contact</h2><p>Pour toute question relative à la confidentialité, écrivez à <SiteLink className="text-link" href={`mailto:${contact.email}`}>{contact.email}</SiteLink>.</p><small>Dernière mise à jour provisoire : 1er août 2026.</small></section></>; }

function ClientAccountDeletionPage() {
  return <main className="notranslate" lang="fr" translate="no">
    <PageHero eyebrow="BS CLIENT · COMPTE ET DONNÉES" title="Suppression de votre compte BS Client." intro="Les demandes et leur suivi sont gérés dans l’application Bomoi Web, même après désinstallation de BS Client." />
    <section className="section legal">
      <p>Consultez la politique de suppression et identifiez votre compte commun sur la page dédiée de Bomoi Web. Vous pourrez enregistrer une demande et conserver son lien confidentiel de suivi.</p>
      <SiteLink className="btn" href="https://app.bomoi.cd/suppression-compte/bs-client">Ouvrir la demande et le suivi dans Bomoi Web</SiteLink>
      <p>Le site officiel ne réalise pas la suppression. Les durées applicables et le contact sont indiqués dans la politique publiée par le propriétaire dans Bomoi Web.</p>
      <p><SiteLink className="text-link" href="/confidentialite/bs-client">Politique de confidentialité de BS Client</SiteLink></p>
    </section>
  </main>;
}

function ClientFeedbackPage() {
  const body = [
    "Type de retour (problème, suggestion ou question) :",
    "Version de BS Client :",
    "Modèle du téléphone et version Android :",
    "Description du retour :",
    "Étapes pour reproduire le problème :",
    "Résultat attendu :",
    "Résultat observé et message affiché :",
  ].join("\r\n\r\n");
  const email = `mailto:${contact.email}?subject=${encodeURIComponent("Retour BS Client")}&body=${encodeURIComponent(body)}`;
  return <>
    <PageHero eyebrow="BS CLIENT" title="Vos retours nous aident à améliorer BS Client." intro="Signalez un problème, proposez une amélioration ou posez une question à l’équipe Bomoi." />
    <section className="section legal">
      <h2>Envoyer un commentaire</h2>
      <p>Le bouton ci-dessous ouvre votre application de messagerie avec un modèle à compléter. Vous pourrez relire votre message et ajouter une capture d’écran avant de l’envoyer.</p>
      <SiteLink className="btn" href={email}>Préparer mon e-mail</SiteLink>
      <p>Si votre messagerie ne s’ouvre pas, écrivez directement à <SiteLink className="text-link" href={`mailto:${contact.email}`}>{contact.email}</SiteLink> avec l’objet « Retour BS Client ».</p>
      <h2>Les informations utiles</h2>
      <ul className="check-list">
        <li>La version de BS Client, le modèle du téléphone et la version Android.</li>
        <li>L’écran concerné et les étapes pour reproduire le problème.</li>
        <li>Le résultat attendu, le résultat observé et le message exact affiché.</li>
        <li>Une capture d’écran si elle permet de mieux comprendre le problème.</li>
      </ul>
      <p>Ne transmettez pas votre mot de passe ni vos codes de vérification. Masquez les données personnelles et les informations confidentielles dans vos captures.</p>
      <p>Cette page prépare un e-mail. Votre retour est transmis lorsque vous l’envoyez depuis votre messagerie.</p>
      <h2>Besoin d’aide pour utiliser l’application ?</h2>
      <p>Consultez le <SiteLink className="text-link" href="/documentation/bomoi-stock-client">manuel de BS Client</SiteLink> et la <SiteLink className="text-link" href="/confidentialite/bs-client">politique de confidentialité</SiteLink>.</p>
    </section>
  </>;
}

function ClientTermsPage() {
  return <main className="notranslate" lang="fr" translate="no">
    <PageHero
      eyebrow="BS CLIENT · CONDITIONS D’UTILISATION"
      title="Conditions d’utilisation de BS Client."
      intro="Les règles d’accès et d’utilisation de votre espace client Bomoi."
    />
    <section className="section legal" aria-label="Conditions d’utilisation de BS Client">
      <p>Dernière mise à jour le <time dateTime="2026-11-26">26 novembre 2026</time>.</p>

      <h2>Le service concerné</h2>
      <p>Ces conditions s’appliquent à BS Client, également appelée Bomoi Stock Client ou Bomoi Stock Espace Client, dont l’identifiant Android est <code>com.bomoi.stock.customer</code>. Bomoi fournit l’application et son compte commun. Chaque entreprise à laquelle vous êtes rattaché gère sa relation commerciale avec vous, les opérations qu’elle enregistre et les autorisations qu’elle vous accorde.</p>
      <p>L’application permet de consulter les informations et documents accessibles à votre profil et d’utiliser les fonctions d’échange proposées par le service. L’utilisation de BS Client implique de respecter les présentes conditions et les règles applicables aux services utilisés.</p>

      <h2>Compte et accès aux entreprises</h2>
      <p>L’accès nécessite un compte client actif et un rattachement à l’entreprise concernée. Les invitations, les vérifications de sécurité et, lorsqu’ils s’appliquent, les abonnements déterminent les fonctionnalités disponibles. Votre compte commun permet de retrouver vos entreprises. Chaque rattachement conserve ses permissions, ses documents et ses conditions d’accès.</p>
      <p>Utilisez des informations exactes et un compte dont vous êtes autorisé à vous servir. Protégez votre téléphone, votre mot de passe et vos codes de sécurité. Signalez à Bomoi toute utilisation suspecte de votre compte et utilisez la déconnexion lorsque vous quittez un appareil partagé.</p>

      <h2>Utilisation des informations commerciales</h2>
      <p>Les commandes, achats, livraisons, paiements, comptes et relevés affichés proviennent des données rendues accessibles par l’entreprise concernée. Avant une démarche commerciale, vérifiez l’entreprise sélectionnée, les références des documents et leur état. Adressez les demandes de correction, de livraison, de règlement ou de contestation commerciale à cette entreprise.</p>
      <p>Les conditions de vente, de paiement, de livraison et de remboursement des biens ou prestations relèvent de votre accord avec l’entreprise concernée. Les conditions d’un abonnement à l’espace client dépendent de l’offre souscrite et des informations communiquées lors de son activation.</p>

      <h2>Messagerie, images et documents</h2>
      <p>Vous êtes responsable des contenus que vous transmettez et du choix de leurs destinataires. Envoyez uniquement les informations et documents que vous êtes autorisé à communiquer. Respectez la confidentialité, les droits des autres personnes et les règles des groupes ou services auxquels vous participez.</p>
      <p>Les contenus illicites, frauduleux, menaçants ou portant atteinte aux droits d’autrui, le harcèlement et les envois abusifs sont interdits. Signalez les difficultés liées à un échange au service concerné ou à Bomoi en indiquant les éléments utiles à leur examen.</p>

      <h2>Sécurité et bon fonctionnement</h2>
      <p>Utilisez l’application dans le cadre des accès accordés à votre compte. Toute tentative d’usurpation d’identité, de contournement des permissions, d’accès aux données d’un autre compte ou de perturbation du service est interdite. Signalez une anomalie de sécurité à Bomoi afin de permettre sa prise en charge.</p>

      <h2>Connexion, synchronisation et disponibilité</h2>
      <p>La connexion, la vérification des droits, l’actualisation des informations et l’envoi des échanges nécessitent un accès réseau aux services Bomoi. Certaines données déjà téléchargées peuvent rester consultables hors ligne. Leur date d’actualisation et les états de synchronisation permettent de vérifier si une opération a été transmise.</p>
      <p>Lorsqu’une opération reste en attente ou qu’un résultat est incertain, vérifiez son état avant de la renouveler et contactez l’interlocuteur concerné si nécessaire. La disponibilité peut être affectée par le réseau, la maintenance, une interruption technique ou les conditions d’accès de l’entreprise.</p>

      <h2>Données personnelles et fermeture du compte</h2>
      <p>La <SiteLink className="text-link" href="/confidentialite/bs-client">politique de confidentialité de BS Client</SiteLink> décrit les données utilisées, les destinataires, la conservation et les démarches relatives à vos données.</p>
      <p>Vous pouvez cesser d’utiliser l’application et vous déconnecter. Pour demander la suppression de votre compte ou de vos données, contactez <SiteLink className="text-link" href={`mailto:${contact.email}`}>{contact.email}</SiteLink>. Les informations nécessaires à la vérification de votre demande et les éventuelles obligations de conservation sont précisées lors de son traitement.</p>
      <p>L’accès à une entreprise suit l’état de votre compte, de votre rattachement, de vos permissions et de l’abonnement applicable. Pour comprendre ou faire réexaminer une restriction, contactez Bomoi ou l’entreprise concernée en précisant le message reçu.</p>

      <h2>Mises à jour et assistance</h2>
      <p>Les fonctionnalités et ces conditions peuvent évoluer avec le service. Consultez la date de mise à jour de cette page et les informations accompagnant les nouvelles versions. Pour toute question sur l’utilisation de BS Client, écrivez à <SiteLink className="text-link" href={`mailto:${contact.email}`}>{contact.email}</SiteLink> en précisant l’entreprise et la fonctionnalité concernées.</p>
      <p><SiteLink className="text-link" href="/documentation/bomoi-stock-client">Consulter le manuel de BS Client</SiteLink></p>
    </section>
  </main>;
}

function StockPosTermsPage() {
  return <main className="notranslate" lang="fr" translate="no">
    <PageHero
      eyebrow="STOCK POS · CONDITIONS D’UTILISATION"
      title="Conditions d’utilisation de Bomoi Stock POS."
      intro="Les règles d’accès et d’utilisation de l’application de vente, d’encaissement et de gestion de caisse de votre entreprise."
    />
    <section className="section legal" aria-label="Conditions d’utilisation de Bomoi Stock POS">
      <p>Dernière mise à jour le <time dateTime="2026-11-29">29 novembre 2026</time>.</p>

      <h2>Le service concerné</h2>
      <p>Ces conditions concernent l’application Android Stock POS, également appelée Bomoi Stock POS ou Bomoi Sales Mobile, dont le nom de package est <code>com.bomoi.stock.pos</code>. Bomoi fournit l’application et ses services techniques. L’entreprise utilisatrice gère ses agents, leurs autorisations et les opérations commerciales réalisées dans son environnement.</p>
      <p>Stock POS est destiné à un usage professionnel par des agents autorisés. Son utilisation implique de respecter les présentes conditions, les règles de votre entreprise et les conditions du service Bomoi auquel elle a souscrit. Les engagements spécifiques convenus avec l’entreprise, notamment pour l’offre et l’assistance, restent applicables.</p>

      <h2>Compte, droits et sécurité</h2>
      <p>L’accès nécessite un compte actif, les permissions adaptées et une affectation au site ou au poste concerné. Les fonctionnalités disponibles dépendent de ces droits, des paramètres de l’entreprise, de la journée de travail ouverte et de l’état du service ou de l’abonnement applicable. Un compte de démonstration ne doit servir qu’aux opérations de test autorisées.</p>
      <p>Utilisez uniquement un compte dont vous êtes autorisé à vous servir. Protégez vos identifiants, vos codes de sécurité et votre terminal. Ne partagez pas votre mot de passe. Sur un appareil partagé, vérifiez le compte et l’entreprise avant toute opération, puis déconnectez-vous lorsque vous terminez votre utilisation. Signalez rapidement à Bomoi et à votre administrateur toute utilisation suspecte ou perte du terminal.</p>
      <p>Il est interdit d’usurper une identité, de contourner une permission ou un contrôle de sécurité, d’accéder aux données d’une autre entreprise sans autorisation, de falsifier les opérations ou de perturber le service.</p>

      <h2>Ventes, encaissements et responsabilité de saisie</h2>
      <p>Avant de valider une vente, vérifiez le client et son site, les articles et variantes, le stockage, les quantités facturées et bonus, les prix, remises et taxes ainsi que le montant reçu et sa devise. Les règles des ventes au détail et en gros dépendent des paramètres de l’entreprise. Une combinaison d’article possède son propre stock ; le stock d’une autre variante ne constitue pas une disponibilité pour celle que vous vendez.</p>
      <p>Les opérations réalisées avec votre compte doivent correspondre aux ventes et mouvements effectivement autorisés par votre entreprise. Vérifiez les montants réellement reçus avant de confirmer un encaissement. L’application enregistre les informations de paiement saisies ; elle ne remplace pas la vérification de la réception effective des fonds.</p>
      <p>Les conditions de vente des biens, de livraison, de remboursement et de règlement relèvent de l’accord entre l’entreprise vendeuse et ses clients. Pour une contestation commerciale ou une erreur de saisie, contactez le responsable habilité de cette entreprise. La suppression ou la fermeture d’un compte n’annule pas automatiquement une vente ou une écriture déjà enregistrée.</p>

      <h2>Fonctionnement hors ligne et synchronisation</h2>
      <p>Le catalogue et les informations déjà téléchargés permettent les fonctions hors ligne prévues par l’application. Leur disponibilité et leurs montants reflètent le dernier état reçu, ajusté des opérations locales connues. L’accès initial, l’actualisation et la synchronisation nécessitent une connexion aux services Bomoi. Un accès hors ligne ne confère pas de droit supplémentaire.</p>
      <p>Une vente enregistrée sur le terminal peut rester en attente de synchronisation. Vérifiez son état dans l’historique avant de la recréer. En cas de délai réseau ou de résultat incertain, conservez l’opération existante et utilisez les actions de reprise prévues. Si un conflit est signalé, faites examiner son motif par une personne habilitée ; ne supposez pas que la vente est déjà confirmée sur le serveur.</p>
      <p>Vérifiez les opérations en attente avant une désinstallation, un effacement des données ou un changement de terminal. Ces interventions peuvent supprimer des données locales non encore transmises. La déconnexion de l’application ne constitue pas une suppression des données déjà conservées par l’entreprise.</p>

      <h2>Scan, impression et documents</h2>
      <p>Le scan des codes-barres et QR codes des articles est facultatif et nécessite l’autorisation de l’appareil photo. L’impression dépend d’un terminal, d’un pilote et d’une imprimante compatibles, correctement configurés. Les autorisations Bluetooth ou USB peuvent être nécessaires selon le matériel utilisé.</p>
      <p>Contrôlez le contenu et la sortie physique du reçu. Si l’impression échoue ou reste incertaine, consultez la vente existante et utilisez la réimpression plutôt que de réaliser un nouvel encaissement. Vous êtes responsable de la destination des documents imprimés et de leur remise aux personnes autorisées.</p>

      <h2>Données de l’entreprise et confidentialité</h2>
      <p>Utilisez les données accessibles dans Stock POS uniquement pour les missions autorisées par votre entreprise. Respectez la confidentialité des informations des clients, des agents, des ventes, des stocks et des caisses. Ne communiquez un document ou une information qu’aux destinataires habilités.</p>
      <p>La <SiteLink className="text-link" href="/confidentialite/stock-pos/">politique de confidentialité de Bomoi Stock POS</SiteLink> explique les données traitées, leurs finalités, leurs destinataires, le stockage local, la conservation et les demandes relatives aux données personnelles. L’utilisation de l’application ne transfère pas à Bomoi la propriété des données commerciales que l’entreprise y enregistre.</p>

      <h2>Disponibilité, mises à jour et assistance</h2>
      <p>Le fonctionnement dépend notamment du terminal, de son système, des périphériques, du réseau, de la configuration de l’entreprise et de la disponibilité des services. Une maintenance, une interruption ou une évolution technique peut affecter l’accès ou certaines fonctions. Les engagements particuliers de disponibilité et d’assistance sont ceux convenus pour le service souscrit par l’entreprise.</p>
      <p>Utilisez une version adaptée aux services Bomoi de votre entreprise et suivez les consignes de mise à jour transmises par votre administrateur. En cas d’anomalie, indiquez au support l’entreprise, la référence de l’opération, l’action effectuée et le message affiché, sans transmettre votre mot de passe. Vérifiez les opérations avant toute nouvelle saisie.</p>

      <h2>Utilisation du logiciel et conditions commerciales</h2>
      <p>Bomoi et les titulaires concernés conservent leurs droits sur le logiciel, les marques et les contenus qu’ils fournissent. L’accès au service autorise l’utilisation de Stock POS dans le cadre des droits accordés à votre entreprise ; il n’autorise pas une reproduction ou une redistribution du logiciel en dehors des autorisations applicables.</p>
      <p>Les tarifs, abonnements et prestations d’assistance sont définis par l’offre souscrite ou l’accord conclu avec l’entreprise. Ces conditions d’utilisation n’ajoutent pas de frais ni d’engagement d’achat à cette offre.</p>

      <h2>Fin d’accès et demandes relatives au compte</h2>
      <p>Vous pouvez cesser d’utiliser l’application et vous déconnecter. Pour demander la fermeture de votre compte, l’accès à vos données, leur rectification ou leur suppression, adressez-vous à votre administrateur et à <SiteLink className="text-link" href={`mailto:${contact.email}?subject=Stock%20POS%20-%20Compte%20et%20conditions`}>{contact.email}</SiteLink>, en précisant votre compte et l’entreprise concernée. Une vérification de votre identité et de votre qualité pour agir peut être nécessaire.</p>
      <p>Les restrictions d’accès suivent l’état du compte, de ses affectations, de ses permissions et du service applicable. Pour faire examiner un refus, communiquez le message affiché à votre administrateur ou à Bomoi. Les données commerciales et justificatifs soumis à une obligation de conservation peuvent être maintenus après la fin de l’accès, comme expliqué dans la politique de confidentialité.</p>

      <h2>Évolution des conditions et contact</h2>
      <p>Ces conditions peuvent être actualisées lorsque l’application ou les services évoluent. La date figurant sur cette page permet d’identifier la version consultée. Les informations accompagnant les mises à jour et les échanges avec votre administrateur précisent les changements qui vous concernent.</p>
      <p>Pour toute question sur ces conditions, écrivez à <SiteLink className="text-link" href={`mailto:${contact.email}`}>{contact.email}</SiteLink> ou consultez la <SiteLink className="text-link" href="/contact">page de contact de Bomoi</SiteLink>.</p>
      <p><SiteLink className="text-link" href="/confidentialite/stock-pos/">Politique de confidentialité</SiteLink> · <SiteLink className="text-link" href="/documentation/bomoi-pos">Manuel utilisateur de Stock POS</SiteLink> · <SiteLink className="text-link" href="/telechargements/bomoi-pos">Découvrir l’application</SiteLink></p>
    </section>
  </main>;
}

function ExchangePosTermsPage() {
  return <main className="notranslate" lang="fr" translate="no">
    <PageHero
      eyebrow="EXCHANGE POS · CONDITIONS D’UTILISATION"
      title="Conditions d’utilisation de Bomoi Exchange POS."
      intro="Les règles d’accès et d’utilisation de l’application de change, de consultation de caisse, d’impression et de synchronisation de votre entreprise."
    />
    <section className="section legal" aria-label="Conditions d’utilisation de Bomoi Exchange POS">
      <p>Dernière mise à jour le <time dateTime="2026-11-30">30 novembre 2026</time>.</p>

      <h2>Le service concerné</h2>
      <p>Ces conditions concernent l’application Android Exchange, également présentée sous le nom Bomoi Exchange POS, dont le nom de package est <code>cd.bomoi.exchange.pos</code>. Bomoi fournit l’application et ses services techniques. L’entreprise utilisatrice gère ses agents, leurs affectations, leurs autorisations et les opérations de change réalisées dans son environnement.</p>
      <p>L’application est destinée à un usage professionnel par des agents autorisés. Son utilisation implique de respecter les présentes conditions, les règles de votre entreprise et les conditions du service Bomoi auquel elle a souscrit. Les engagements spécifiques convenus avec l’entreprise, notamment pour l’offre et l’assistance, restent applicables.</p>

      <h2>Compte, droits et sécurité</h2>
      <p>L’accès nécessite un compte actif et les permissions et affectations adaptées à l’entreprise, au site et au poste concernés. Les fonctions disponibles dépendent de ces droits, des paramètres de l’entreprise, de la journée de travail et de l’état du service. La connexion peut demander un code de vérification et le choix de l’entreprise et du site autorisés.</p>
      <p>Utilisez uniquement un compte dont vous êtes autorisé à vous servir. Protégez vos identifiants, vos codes de sécurité et le terminal. Sur un appareil partagé, vérifiez l’identité de l’agent, l’entreprise et le site avant toute opération, puis déconnectez-vous à la fin de votre utilisation. Signalez rapidement une perte du terminal ou une utilisation suspecte à votre administrateur et à Bomoi.</p>
      <p>L’usurpation d’identité, le contournement des permissions, l’accès non autorisé aux données d’autrui, la falsification d’opérations et la perturbation du service sont interdits.</p>

      <h2>Opérations de change et responsabilité de saisie</h2>
      <p>Avant de confirmer un achat ou une vente de devises, vérifiez le sens de l’opération, les devises, les montants reçus et remis, les taux et contre-valeurs affichés, le complément éventuel, le partenaire, la référence et les justificatifs. Vérifiez également le contexte de travail et la réception ou la remise effective des fonds. Une saisie dans l’application ne remplace pas le contrôle physique ou bancaire des fonds.</p>
      <p>Les opérations doivent correspondre aux échanges effectivement autorisés par l’entreprise. Les calculs et contrôles définitifs relèvent du service de gestion de l’entreprise. Les informations disponibles hors ligne correspondent aux dernières données téléchargées ; leur utilisation ne garantit pas qu’une opération sera acceptée sans conflit lors de sa synchronisation.</p>
      <p>Une erreur, une contestation ou une demande de correction doit être examinée par un responsable habilité de l’entreprise. Ne ressaisissez pas un échange déjà réalisé pour corriger son montant, son taux ou sa journée. La fermeture du compte et la suppression des données du terminal n’annulent pas une opération financière.</p>

      <h2>Fonctionnement hors ligne et synchronisation</h2>
      <p>Après le téléchargement initial des données nécessaires, les fonctions hors ligne prévues permettent de préparer les montants et d’enregistrer localement plusieurs opérations en attente. Ces opérations conservent leurs références, montants, taux et journée d’origine. L’accès initial, l’actualisation et la synchronisation nécessitent une connexion aux services Bomoi ; une authentification serveur valide reste nécessaire pour synchroniser.</p>
      <p>Consultez l’historique et l’état de synchronisation avant toute nouvelle saisie. Si un envoi échoue ou si son résultat est incertain, conservez l’opération existante et utilisez les actions de reprise proposées. Un conflit ou un refus serveur ne signifie pas que l’échange de fonds n’a pas eu lieu et ne supprime pas automatiquement l’opération locale. Faites examiner le motif et les instructions par une personne habilitée, sans réaliser une seconde fois le même échange.</p>
      <p>Vérifiez les opérations et justificatifs en attente avant une désinstallation, un effacement des données ou un changement de terminal. Ces interventions peuvent supprimer les éléments encore uniquement locaux. La déconnexion ne constitue pas une demande de suppression des données conservées par l’entreprise.</p>

      <h2>Justificatifs, impression et reçus</h2>
      <p>Ajoutez uniquement les photos, images ou PDF nécessaires à l’opération et que vous êtes autorisé à transmettre. Vous êtes responsable de leur exactitude, de leur pertinence et du respect des droits des personnes concernées. L’appareil photo nécessite votre autorisation ; l’import de fichiers permet de choisir un document existant.</p>
      <p>L’impression dépend du terminal, du pilote et de l’imprimante configurés. Des autorisations Bluetooth ou USB peuvent être nécessaires. Contrôlez la destination, le contenu et la sortie physique du reçu. Une impression échouée ou incertaine ne justifie pas un nouvel échange de fonds : retrouvez l’opération dans l’historique et utilisez la réimpression si nécessaire.</p>
      <p>Le reçu client ne présente pas l’état de synchronisation ; vérifiez cet état dans l’application. La présence d’un reçu imprimé ne garantit pas à elle seule la confirmation de l’opération sur le serveur. Remettez les documents uniquement aux personnes autorisées.</p>

      <h2>Données de l’entreprise et confidentialité</h2>
      <p>Utilisez les informations accessibles uniquement pour les missions autorisées par l’entreprise. Respectez la confidentialité des données des agents, partenaires, opérations, justificatifs et caisses. Ne communiquez ces informations qu’aux destinataires habilités.</p>
      <p>La <SiteLink className="text-link" href="/confidentialite/exchange-pos/">politique de confidentialité de Bomoi Exchange POS</SiteLink> décrit les données traitées, leurs finalités, leurs destinataires, le stockage local, la conservation et les demandes relatives aux données personnelles. L’utilisation de l’application ne transfère pas à Bomoi la propriété des données commerciales de l’entreprise.</p>

      <h2>Disponibilité, mises à jour et assistance</h2>
      <p>Le fonctionnement dépend du terminal, de son système, des périphériques, du réseau, des paramètres de l’entreprise et de la disponibilité des services. Une maintenance, une interruption ou une évolution technique peut affecter l’accès ou certaines fonctions. Les engagements particuliers de disponibilité et d’assistance restent ceux convenus avec l’entreprise.</p>
      <p>Suivez les consignes de mise à jour de votre administrateur. En cas d’anomalie, communiquez au support l’entreprise, la référence de l’opération, l’action effectuée et le message affiché, sans transmettre de mot de passe ni de code de vérification. Conservez les données locales et vérifiez l’historique avant toute nouvelle saisie.</p>

      <h2>Utilisation du logiciel et conditions commerciales</h2>
      <p>Bomoi et les titulaires concernés conservent leurs droits sur le logiciel, les marques et les contenus qu’ils fournissent. L’accès autorise l’utilisation de l’application dans le cadre des droits accordés à l’entreprise ; il n’autorise pas sa reproduction ou sa redistribution en dehors des autorisations applicables.</p>
      <p>Les tarifs, abonnements et prestations d’assistance sont définis par l’offre souscrite ou l’accord conclu avec l’entreprise. Ces conditions n’ajoutent pas de frais ni d’engagement d’achat à cette offre. Les conditions des échanges de devises avec les clients relèvent de l’entreprise qui les réalise.</p>

      <h2>Fin d’accès et demandes relatives au compte</h2>
      <p>Vous pouvez cesser d’utiliser l’application et vous déconnecter. Pour demander la fermeture du compte, l’accès à vos données, leur rectification ou leur suppression, contactez votre administrateur et <SiteLink className="text-link" href={`mailto:${contact.email}?subject=Exchange%20POS%20-%20Compte%20et%20conditions`}>{contact.email}</SiteLink>. Précisez « Bomoi Exchange POS », le compte et l’entreprise concernés. Une vérification de votre identité et de votre qualité pour agir peut être nécessaire.</p>
      <p>Les restrictions d’accès suivent l’état du compte, de ses affectations, de ses permissions et du service applicable. Pour faire examiner un refus, transmettez le message affiché à votre administrateur ou à Bomoi. Les opérations et pièces soumises à une obligation de conservation peuvent être maintenues après la fin de l’accès, comme indiqué dans la politique de confidentialité.</p>

      <h2>Évolution des conditions et contact</h2>
      <p>Ces conditions peuvent être actualisées lorsque l’application ou les services évoluent. La date affichée permet d’identifier la version consultée. Les informations accompagnant les mises à jour et les échanges avec votre administrateur précisent les changements qui vous concernent.</p>
      <p>Pour toute question, écrivez à <SiteLink className="text-link" href={`mailto:${contact.email}`}>{contact.email}</SiteLink> ou consultez la <SiteLink className="text-link" href="/contact">page de contact de Bomoi</SiteLink>.</p>
      <p><SiteLink className="text-link" href="/confidentialite/exchange-pos/">Politique de confidentialité</SiteLink> · <SiteLink className="text-link" href="/documentation/bomoi-exchange-pos">Manuel utilisateur</SiteLink> · <SiteLink className="text-link" href="/telechargements/bomoi-exchange-pos">Découvrir l’application</SiteLink></p>
    </section>
  </main>;
}


function TontineTermsPage() {
  return <main className="notranslate" lang="fr" translate="no">
    <PageHero
      eyebrow="BOMOI TONTINE · CONDITIONS D’UTILISATION"
      title="Conditions d’utilisation de Bomoi Tontine."
      intro="Ces conditions s’adressent aux membres qui utilisent l’application pour suivre leurs tontines et échanger avec leur organisation."
    />
    <section className="section legal" aria-label="Conditions d’utilisation de Bomoi Tontine">
      <p><strong>Dernière mise à jour le 17 décembre 2026.</strong></p>
      <p>Bomoi édite l’application mobile Bomoi Tontine, identifiée sur Android par <code>cd.bomoi.tontine</code>. En utilisant l’application, vous vous engagez à respecter ces conditions et les droits des autres membres.</p>

      <h2>Votre compte et vos accès</h2>
      <p>Utilisez votre propre compte Client. Votre organisation gère votre rattachement aux tontines et les informations auxquelles vous avez accès. Si vous participez auprès de plusieurs organisations, vérifiez celle que vous avez sélectionnée avant de consulter une opération ou d’envoyer un message.</p>
      <p>Gardez vos identifiants et vos codes de vérification confidentiels. Verrouillez votre téléphone et déconnectez-vous avant de le céder. En cas de perte ou d’accès suspect, prévenez votre organisation et l’assistance Bomoi.</p>

      <h2>Cotisations, frais et cagnottes</h2>
      <p>Votre organisation définit les règles de participation, le calendrier des tours, les cotisations, les frais et les éventuelles pénalités. Consultez ces règles auprès du gestionnaire de la tontine. L’application présente les opérations enregistrées par l’organisation.</p>
      <p>Un montant net estimé peut évoluer selon les retenues appliquées. Il ne confirme pas un versement. Pour vérifier une remise, consultez le tour concerné dans Mes cagnottes, la devise, le montant brut, les retenues et le net enregistré. Si vous constatez un écart avec la somme reçue, contactez votre gestionnaire avec la référence de l’opération.</p>

      <h2>Consultation hors ligne et notifications</h2>
      <p>Hors ligne, les montants correspondent à la dernière synchronisation. Reconnectez-vous et vérifiez la date de mise à jour avant de vous fier à un solde. Les notifications peuvent être retardées ou désactivées sur votre appareil. Consultez régulièrement vos échéances, même si vous ne recevez pas de rappel.</p>

      <h2>Profil et messagerie</h2>
      <p>Renseignez des coordonnées exactes et utilisez uniquement des photos et des contenus que vous êtes autorisé à partager. Vérifiez les destinataires de chaque message. Ne diffusez pas les données personnelles ou financières d’un autre membre sans autorisation.</p>
      <p>N’utilisez pas le service pour usurper une identité, harceler un membre, solliciter un paiement frauduleux ou contourner les restrictions d’accès. Signalez les messages suspects à votre organisation.</p>

      <h2>Vos données et la fermeture du compte</h2>
      <p>La <SiteLink className="text-link" href="/confidentialite/bomoi-tontine/">politique de confidentialité de Bomoi Tontine</SiteLink> explique le traitement et la conservation de vos informations. Vous pouvez <SiteLink className="text-link" href="https://app.bomoi.cd/suppression-donnees/bomoi-tontine">demander la suppression de certaines données</SiteLink> en conservant votre compte.</p>
      <p>Pour quitter une seule tontine, adressez-vous à son gestionnaire. La <SiteLink className="text-link" href="https://app.bomoi.cd/suppression-compte/bomoi-tontine">demande de suppression du compte Client commun</SiteLink> concerne toutes vos entreprises et les autres services liés à ce compte. Désinstaller l’application ne ferme pas votre compte.</p>

      <h2>Mises à jour et contact</h2>
      <p>Ces conditions peuvent évoluer avec le service. La date en tête de page indique la dernière mise à jour. Pour toute question technique ou relative à ces conditions, écrivez à <SiteLink className="text-link" href={`mailto:${contact.email}`}>{contact.email}</SiteLink> en précisant « Bomoi Tontine » et votre organisation.</p>
    </section>
  </main>;
}

function TontinePrivacyPage() {
  return <main className="notranslate" lang="fr" translate="no">
    <PageHero
      eyebrow="BOMOI TONTINE · CONFIDENTIALITÉ"
      title="Politique de confidentialité de Bomoi Tontine."
      intro="Comment vos informations sont utilisées pour suivre vos cotisations, consulter vos cagnottes et échanger avec votre groupe."
    />
    <section className="section legal" aria-label="Politique de confidentialité de Bomoi Tontine">
      <p><strong>Dernière mise à jour le 17 décembre 2026.</strong></p>
      <p>Cette politique concerne l’application mobile Bomoi Tontine, éditée par Bomoi et identifiée sur Android par <code>cd.bomoi.tontine</code>. Elle s’adresse aux membres des tontines gérées par les organisations qui utilisent Bomoi.</p>

      <h2>Votre compte et votre profil</h2>
      <p>Lorsque vous vous connectez, Bomoi utilise vos identifiants pour vérifier votre identité et retrouver vos organisations et vos droits d’accès. Votre nom, vos coordonnées et votre rattachement à une tontine permettent de vous identifier et de vous présenter les opérations qui vous concernent.</p>
      <p>Vous pouvez ajouter un numéro de téléphone. Les personnes habilitées à consulter la fiche voient que vous avez ajouté ce numéro vous-même. Vous pouvez aussi choisir, remplacer ou supprimer votre photo de profil.</p>

      <h2>Cotisations et cagnottes</h2>
      <p>Votre organisation enregistre les adhésions, les cycles, les tours et les opérations financières. Bomoi utilise les montants, les dates, les échéances et les états de paiement pour afficher vos cotisations, retards, pénalités, frais et avis de retrait. Ces informations permettent aussi de détailler les retenues et le montant net estimé ou versé de chaque cagnotte.</p>

      <h2>Messagerie et photos</h2>
      <p>Les messages, les images jointes, les dates et les indications de lecture sont transmis au service de messagerie pour assurer le suivi des échanges sur mobile et sur le Web. Selon la conversation, vos interlocuteurs sont les membres du groupe, le destinataire privé ou les agents du service choisi. Ils peuvent voir votre identité et votre photo de profil.</p>
      <p>Vous choisissez les images à utiliser dans le sélecteur du téléphone. Une image est envoyée lorsque vous validez votre photo de profil ou envoyez le message. Les destinataires peuvent conserver une copie des images reçues.</p>

      <h2>Notifications sur votre téléphone</h2>
      <p>Si vous activez les notifications, Bomoi associe à votre compte un identifiant d’installation, la plateforme de votre téléphone et un jeton de notification. Expo et, selon votre appareil, Firebase Cloud Messaging de Google ou le service de notifications d’Apple reçoivent les données techniques et le contenu de l’alerte nécessaires à son acheminement.</p>
      <p>Les alertes signalent notamment les messages, les échéances et les versements. Vous pouvez masquer les aperçus sur l’écran verrouillé ou désactiver les notifications dans les réglages du téléphone. Vos avis restent consultables dans Notes.</p>

      <h2>Accès aux données et sécurité</h2>
      <p>Votre organisation gère les dossiers des membres. Ses agents habilités accèdent aux informations nécessaires au suivi des opérations selon leurs droits. Bomoi assure le fonctionnement technique du service. Les prestataires techniques interviennent pour les services qu’ils fournissent, notamment la transmission des notifications. Certaines informations peuvent également être communiquées aux autorités lorsqu’une obligation légale l’impose.</p>
      <p>Les échanges avec le serveur de production utilisent une connexion chiffrée HTTPS. L’application conserve le jeton de session dans le stockage sécurisé du téléphone. Protégez votre appareil par un verrouillage et déconnectez-vous avant de le confier à une autre personne.</p>

      <h2>Conservation et consultation hors ligne</h2>
      <p>Le téléphone conserve les dernières opérations synchronisées pour vous permettre de les consulter sans connexion. Il mémorise aussi vos préférences et les avis que vous avez lus. Les informations hors ligne peuvent changer à la prochaine synchronisation.</p>
      <p>Les données du compte et les échanges sont conservés pour la gestion de votre participation et le suivi des demandes. Après la clôture du compte, les écritures et justificatifs nécessaires aux contrôles comptables, au respect des obligations légales ou au règlement d’un litige peuvent être conservés pendant la durée requise. Désinstaller l’application ne supprime pas les dossiers détenus par votre organisation.</p>

      <h2>Accès, rectification et suppression</h2>
      <p>Pour consulter ou corriger une opération, adressez-vous à l’organisation qui gère votre tontine. Pour toute question sur vos données ou pour demander leur accès, leur rectification, leur suppression ou la fermeture de votre compte, contactez votre organisation ou écrivez à Bomoi à <SiteLink className="text-link" href={`mailto:${contact.email}?subject=Bomoi%20Tontine%20-%20Confidentialite`}>{contact.email}</SiteLink>.</p>
      <p><SiteLink className="text-link" href="/conditions-utilisation/bomoi-tontine/">Conditions d’utilisation de Bomoi Tontine</SiteLink></p>
      <p>Précisez « Bomoi Tontine », le nom de votre organisation et l’objet de votre demande. Une vérification de votre identité peut être nécessaire. Ne communiquez jamais votre mot de passe ou un code de connexion par courriel.</p>
    </section>
  </main>;
}

function SigpecPrivacyPage() {
  return <main className="notranslate" lang="fr" translate="no">
    <PageHero
      eyebrow="SIGPEC MOBILE · CONFIDENTIALITÉ"
      title="Politique de confidentialité de SIGPEC Mobile."
      intro="Données des agents payeurs et des bénéficiaires, paiements, régularisations, justificatifs et fonctionnement hors ligne."
    />
    <section className="section legal" aria-label="Politique de confidentialité de SIGPEC Mobile">
      <p><strong>Dernière mise à jour le 11 décembre 2026.</strong></p>
      <p>Cette politique concerne SIGPEC Mobile, application Android de paiement terrain et de régularisation des salaires, identifiée par le package <code>cd.ifodsa.sigpec</code>. Elle couvre les informations utilisées sur le téléphone ou terminal POS et celles transmises au service SIGPEC pour les opérations autorisées.</p>

      <h2>Service concerné et contact</h2>
      <p>L’application est destinée aux agents habilités par l’organisme qui organise la paie. Cet organisme et ses administrateurs gèrent les comptes, les profils, les affectations aux diocèses et les autorisations d’accès aux dossiers.</p>
      <p>Pour une question concernant un dossier de paie ou une autorisation, contactez le responsable de votre organisme. Pour l’assistance technique ou une demande relative à la confidentialité, contactez Bomoi à <SiteLink className="text-link" href={`mailto:${contact.email}?subject=SIGPEC%20Mobile%20-%20Confidentialite`}>{contact.email}</SiteLink> ou depuis la <SiteLink className="text-link" href="/contact">page de contact de Bomoi</SiteLink>. Précisez « SIGPEC Mobile » et l’organisme concerné pour permettre l’orientation de votre demande.</p>

      <h2>Données utilisées</h2>
      <ul>
        <li><strong>Compte de l’agent payeur.</strong> Identifiant de compte, adresse e-mail, nom de l’agent, profil, diocèse, éléments d’authentification et état de la session.</li>
        <li><strong>Dossiers des bénéficiaires.</strong> Identité, matricule, administration, diocèse, territoire, établissement, période de paie et état des paiements ou régularisations auxquels l’agent est autorisé à accéder.</li>
        <li><strong>Données financières.</strong> Salaire, retenues de crédit, montant net, références et dates de règlement, reçus, motifs de régularisation et éléments de suivi des remises individuelles ou collectives.</li>
        <li><strong>Remises collectives et justificatifs.</strong> Identité et coordonnées du mandataire lorsqu’elles sont renseignées, références d’identification et photos ou documents joints par l’utilisateur pour justifier une opération.</li>
        <li><strong>Terminal et suivi des opérations.</strong> Identifiant POS généré par l’application, réservations des dossiers, état des envois, erreurs de synchronisation et informations nécessaires au suivi des incidents du POS et à l’impression.</li>
      </ul>

      <h2>Utilisation des données</h2>
      <p>Ces données servent à authentifier les agents, appliquer leurs droits, préparer les tournées, réserver les dossiers, enregistrer les paiements et régularisations, calculer et présenter les retenues, produire les reçus et synchroniser les opérations avec le serveur. Elles permettent aussi la restitution des dossiers non payés, le contrôle des remises, la prévention des doubles paiements et le traitement des anomalies.</p>
      <p>Les informations accessibles suivent les habilitations du compte et les dossiers préparés pour le terminal. Les bénéficiaires et les mandataires peuvent être concernés par un dossier même lorsqu’ils ne disposent pas eux-mêmes d’un compte dans l’application.</p>

      <h2>Photos, fichiers et impression</h2>
      <p>L’accès à l’appareil photo est demandé lorsque vous choisissez de photographier un justificatif. Vous pouvez aussi sélectionner une image ou un fichier PDF avec les sélecteurs du système. Les documents choisis sont conservés avec les dossiers concernés puis transmis au service SIGPEC lors de l’envoi de l’opération.</p>
      <p>Les autorisations peuvent être gérées dans les réglages du téléphone. Un refus peut empêcher la capture d’un justificatif ou l’utilisation d’une fonction qui en dépend. Lorsqu’un justificatif est exigé pour un règlement, le dossier doit comporter les pièces requises avant sa validation.</p>
      <p>Lorsque vous imprimez un reçu, les informations nécessaires sont transmises à l’imprimante du POS ou au service d’impression choisi. Si vous ouvrez ou partagez un document dans une autre application, les informations sélectionnées sont remises à cette application à votre demande.</p>

      <h2>Stockage hors ligne et synchronisation</h2>
      <p>Les dossiers préparés, les montants réservés, les justificatifs, les reçus et les opérations en attente sont stockés sur l’appareil pour permettre le travail hors ligne. Les paiements enregistrés localement sont envoyés au serveur lorsque la connexion et les droits d’accès permettent la synchronisation.</p>
      <p>Les éléments de session utilisent le stockage sécurisé fourni par le système. Une empreinte de vérification protégée peut être conservée pour permettre au dernier compte connecté de se reconnecter hors ligne. Les dossiers métier et les documents sont conservés dans le stockage local de l’application.</p>
      <p>La déconnexion conserve les dossiers et reçus utiles à la reprise du travail. La restitution d’un établissement libère sur le serveur les réservations non payées après synchronisation et conserve les paiements déjà enregistrés. Effacer les données de l’application ou la désinstaller peut supprimer des opérations locales encore non synchronisées. Vérifiez leur état auprès du responsable avant cette intervention.</p>

      <h2>Destinataires des informations</h2>
      <p>Les données sont accessibles aux agents, responsables de caisse, administrateurs et autres personnes habilitées par l’organisme utilisateur, selon leurs missions et permissions. Les services techniques nécessaires à l’hébergement, à la synchronisation et à l’assistance peuvent traiter les informations utiles à ces fonctions dans le cadre des accès qui leur sont confiés.</p>
      <p>Les reçus et documents peuvent être communiqués aux bénéficiaires, mandataires ou destinataires choisis par un utilisateur autorisé. Des informations peuvent également être conservées ou communiquées pour répondre à une obligation applicable ou à une demande légalement fondée d’une autorité compétente.</p>

      <h2>Sécurité</h2>
      <p>Les échanges avec le service SIGPEC utilisent HTTPS. L’accès au service repose sur l’authentification, les profils et les affectations du compte. Les réservations des dossiers et les contrôles de validation contribuent à la cohérence des paiements et à leur traçabilité.</p>
      <p>Le terminal contient des informations personnelles et financières. Protégez-le par un verrouillage adapté et signalez rapidement sa perte ou son vol au responsable de votre organisme afin que les accès et dossiers concernés puissent être examinés.</p>

      <h2>Conservation</h2>
      <p>Les informations sont conservées selon les besoins de gestion de la paie, de suivi des crédits, de synchronisation, de justification et de contrôle des opérations, ainsi que les obligations applicables à l’organisme utilisateur. Les reçus, justificatifs et traces d’opérations peuvent devoir être conservés pour des motifs comptables, de contrôle ou de traitement d’un litige.</p>
      <p>La fermeture d’un compte ou la fin de son accès ne provoque pas automatiquement l’effacement des paiements et documents qui doivent rester justifiables. Les informations encore nécessaires à ces obligations sont distinguées des données pouvant être supprimées lors du traitement d’une demande.</p>

      <h2>Vos demandes concernant les données et le compte</h2>
      <p>Pour demander l’accès à vos données, leur rectification, leur suppression ou la fermeture de votre compte, adressez-vous au responsable de votre organisme et à <SiteLink className="text-link" href={`mailto:${contact.email}?subject=SIGPEC%20Mobile%20-%20Compte%20et%20donnees`}>{contact.email}</SiteLink>. Cette démarche reste accessible depuis cette page après désinstallation de l’application. Un bénéficiaire ou un mandataire peut également demander l’examen des données qui le concernent.</p>
      <p>Indiquez SIGPEC Mobile, votre identité, le compte ou dossier concerné et l’organisme ou diocèse qui gère la paie. Une vérification d’identité et de votre qualité pour agir peut être nécessaire. Le traitement tient compte des données concernées, des opérations encore en attente et des obligations de conservation. Les éventuelles limites à la suppression sont précisées lors de l’examen de la demande.</p>

      <h2>Évolution de cette politique</h2>
      <p>Cette page peut être mise à jour pour refléter une évolution de l’application ou du traitement des données. La date de mise à jour figure au début du document. Pour toute question, contactez <SiteLink className="text-link" href={`mailto:${contact.email}`}>{contact.email}</SiteLink>.</p>
    </section>
  </main>;
}

function ExchangePosPrivacyPage() {
  return <main className="notranslate" lang="fr" translate="no">
    <PageHero
      eyebrow="EXCHANGE POS · CONFIDENTIALITÉ"
      title="Politique de confidentialité de Bomoi Exchange POS."
      intro="Les données utilisées pour connecter les agents, enregistrer les opérations de change, conserver les justificatifs, imprimer et synchroniser avec leur entreprise."
    />
    <section className="section legal" aria-label="Politique de confidentialité de Bomoi Exchange POS">
      <p>Dernière mise à jour le <time dateTime="2026-11-30">30 novembre 2026</time>.</p>

      <h2>L’application et vos interlocuteurs</h2>
      <p>Cette politique concerne l’application Android Exchange, également présentée sous le nom Bomoi Exchange POS, dont le nom de package est <code>cd.bomoi.exchange.pos</code>. Elle est destinée aux agents autorisés des entreprises utilisant Bomoi pour leurs opérations de change et de caisse. Elle n’est pas destinée aux enfants.</p>
      <p>Bomoi fournit l’application et les services de connexion. L’entreprise utilisatrice détermine les accès de ses agents et gère ses données commerciales et financières. Pour une opération ou une autorisation, adressez-vous à son administrateur. Pour toute question de confidentialité ou demande concernant vos données, contactez Bomoi à <SiteLink className="text-link" href={`mailto:${contact.email}`}>{contact.email}</SiteLink>.</p>

      <h2>Les données traitées et leurs finalités</h2>
      <ul>
        <li><strong>Compte et connexion :</strong> identifiant et informations nécessaires à l’authentification, code de vérification lorsque demandé, jetons de session, identité de l’agent, entreprise, site, poste, droits et journée de travail. Ces données servent à vous connecter et à limiter l’accès aux opérations autorisées.</li>
        <li><strong>Opérations de change et de caisse :</strong> devises et taux téléchargés, achats et ventes, montants reçus et remis, contre-valeurs, références, dates, partenaires associés, soldes consultables et reçus. Elles permettent de préparer et enregistrer les opérations, consulter l’historique et produire les reçus.</li>
        <li><strong>Justificatifs :</strong> photos, images ou fichiers PDF que vous choisissez d’ajouter, noms des fichiers et informations nécessaires à leur traitement. Leur contenu peut inclure des données personnelles ou financières. Ils sont conservés avec l’opération et transmis aux services de l’entreprise lors de la synchronisation.</li>
        <li><strong>Fonctionnement du service :</strong> identifiants des opérations, états de synchronisation, erreurs et conflits. Ils permettent la reprise des envois, le suivi des décisions et la prévention des doublons. Les connexions exposent l’adresse IP aux serveurs concernés. Lorsque la présence mobile est activée par l’entreprise, le service reçoit les informations de session nécessaires pour signaler la présence de l’agent connecté.</li>
        <li><strong>Réglages et impression :</strong> préférences d’affichage, format des reçus et configuration de l’imprimante choisie, notamment son nom et son identifiant. Les diagnostics peuvent afficher localement le modèle du terminal, sa version Android et l’état de l’imprimante ; vous pouvez les communiquer au support à votre initiative.</li>
      </ul>
      <p>L’application ne comporte pas de publicité ciblée ni de suivi publicitaire. Bomoi ne vend pas les données personnelles traitées par l’application.</p>

      <h2>Photos, fichiers et autorisations</h2>
      <p>L’appareil photo est utilisé lorsque vous choisissez de photographier un justificatif. La sélection d’images ou de fichiers sert à importer les documents que vous désignez ; elle ne transmet pas automatiquement toute votre photothèque. Vous pouvez refuser ou retirer l’autorisation de caméra dans les réglages Android et utiliser l’import de fichiers disponible dans l’application.</p>
      <p>Ajoutez uniquement les documents nécessaires à l’opération et que vous êtes autorisé à communiquer. L’application ne demande pas l’accès au carnet d’adresses, au microphone ou à la géolocalisation pour enregistrer une opération de change.</p>

      <h2>Imprimantes et ouverture de documents</h2>
      <p>Bluetooth permet de communiquer avec l’imprimante que vous choisissez parmi les appareils associés ; Android peut demander l’accès aux appareils à proximité. Une imprimante USB peut nécessiter une autorisation de connexion. Selon le terminal, l’impression peut aussi passer par une imprimante intégrée ou le service d’impression Android.</p>
      <p>Le reçu envoyé à l’imprimante contient les informations nécessaires à l’opération, qui peuvent inclure l’identité de l’agent, le partenaire et les montants échangés. Un justificatif ouvert dans un lecteur PDF ou partagé à votre demande est communiqué à l’application ou à la destination choisie. Vérifiez la destination des documents et protégez les reçus papier.</p>

      <h2>Stockage local, fonctionnement hors ligne et sécurité</h2>
      <p>Le terminal conserve les données téléchargées nécessaires au travail hors ligne, les informations de session, les réglages, l’historique disponible, les opérations en attente et leurs justificatifs. Les jetons de connexion utilisent le stockage sécurisé du système. Les données métier et les copies des justificatifs sont stockées localement dans l’espace de l’application ; cela ne signifie pas que toutes les données locales sont chiffrées.</p>
      <p>Les données locales sont organisées par serveur, entreprise, agent et site. Protégez le terminal par un verrouillage adapté, en particulier s’il est partagé. Les échanges de production avec les services Bomoi utilisent HTTPS et sont soumis à l’authentification et aux droits d’accès.</p>
      <p>Les opérations réalisées hors ligne sont conservées avant envoi et synchronisées lorsque le réseau et une authentification serveur valide le permettent. Un conflit ou un refus ne supprime pas automatiquement l’opération locale. La déconnexion ne supprime pas l’historique déjà enregistré sur le serveur. Désinstaller l’application ou effacer ses données peut supprimer les opérations et justificatifs encore uniquement locaux : vérifiez leur synchronisation avant toute intervention.</p>

      <h2>Qui peut recevoir les données</h2>
      <p>Les données sont accessibles à l’agent connecté et aux personnes habilitées de l’entreprise concernée dans la limite de leurs droits. Les informations nécessaires à la connexion et aux opérations sont transmises aux services Bomoi d’authentification et de gestion utilisés par l’entreprise. Les équipes et prestataires techniques d’hébergement, de maintenance ou d’assistance peuvent traiter les informations nécessaires à leur mission.</p>
      <p>Les reçus et documents sont communiqués aux imprimantes, applications ou destinataires que vous choisissez. Certaines informations peuvent également être conservées ou communiquées pour répondre à une obligation légale applicable ou à une demande d’une autorité compétente.</p>

      <h2 id="suppression-des-donnees">Conservation et demandes de suppression</h2>
      <p>Les données de compte et de fonctionnement sont conservées selon les besoins d’accès, de sécurité et d’assistance. Les opérations financières, justificatifs, traces et sauvegardes suivent les besoins de l’entreprise et les obligations comptables ou légales applicables. Leur conservation peut se poursuivre après la fin de l’accès de l’agent lorsque ces obligations l’exigent.</p>
      <p>Pour demander l’accès à vos données, leur rectification ou la suppression de votre compte et des données associées, écrivez à <SiteLink className="text-link" href={`mailto:${contact.email}?subject=Exchange%20POS%20-%20Donn%C3%A9es%20personnelles`}>{contact.email}</SiteLink> et, pour les données de l’entreprise, contactez son administrateur. Indiquez « Bomoi Exchange POS », votre identifiant de compte, l’entreprise concernée et l’objet de votre demande. Ne communiquez jamais votre mot de passe ni votre code de vérification. Une vérification de votre identité et de votre qualité pour agir peut être nécessaire.</p>
      <p>La demande est examinée avec l’entreprise concernée. Certaines pièces, écritures ou traces peuvent devoir être conservées pour respecter une obligation légale ou protéger les droits de l’entreprise. La suppression de l’accès au compte ne correspond pas à l’annulation d’une opération de change ni à l’effacement automatique de toutes les pièces comptables. Effacer les données du téléphone ne constitue pas une demande de suppression au serveur.</p>

      <h2>Contact et évolution de cette politique</h2>
      <p>Contact confidentialité : <SiteLink className="text-link" href={`mailto:${contact.email}`}>{contact.email}</SiteLink>. Les coordonnées de Bomoi sont également disponibles sur la <SiteLink className="text-link" href="/contact">page de contact</SiteLink>. Cette politique est mise à jour lorsque les fonctionnalités ou les traitements décrits évoluent ; la date affichée permet d’identifier la version consultée.</p>
      <p><SiteLink className="text-link" href="/conditions-utilisation/exchange-pos/">Conditions d’utilisation de Bomoi Exchange POS</SiteLink></p>
      <p><SiteLink className="text-link" href="/telechargements/bomoi-exchange-pos">Découvrir Bomoi Exchange POS</SiteLink> · <SiteLink className="text-link" href="/documentation/bomoi-exchange-pos">Consulter le manuel utilisateur</SiteLink></p>
    </section>
  </main>;
}


function StockPosPrivacyPage() {
  return <main className="notranslate" lang="fr" translate="no">
    <PageHero
      eyebrow="STOCK POS · CONFIDENTIALITÉ"
      title="Politique de confidentialité de Bomoi Stock POS."
      intro="Les données utilisées pour connecter les agents, préparer les ventes, encaisser, imprimer les reçus et synchroniser les opérations avec leur entreprise."
    />
    <section className="section legal" aria-label="Politique de confidentialité de Bomoi Stock POS">
      <p>Dernière mise à jour le <time dateTime="2026-11-29">29 novembre 2026</time>.</p>

      <h2>L’application et vos interlocuteurs</h2>
      <p>Cette politique concerne l’application Android Stock POS, également présentée sous les noms Bomoi Stock POS et Bomoi Sales Mobile, dont le nom de package est <code>com.bomoi.stock.pos</code>. Elle est destinée aux agents autorisés des entreprises utilisant Bomoi pour leurs ventes et leurs opérations de caisse. Elle n’est pas destinée aux enfants.</p>
      <p>Bomoi fournit l’application et les services de connexion. L’entreprise utilisatrice détermine les accès de ses agents et gère les données commerciales de ses clients, ses ventes, ses stocks et ses caisses. Pour une opération commerciale ou une autorisation, adressez-vous à l’administrateur de votre entreprise. Pour toute question de confidentialité ou demande concernant vos données, écrivez à Bomoi à <SiteLink className="text-link" href={`mailto:${contact.email}`}>{contact.email}</SiteLink>.</p>

      <h2>Les données traitées</h2>
      <ul>
        <li><strong>Compte et connexion :</strong> identifiant de connexion, informations d’authentification nécessaires à la connexion, jetons de session, identité de l’agent, entreprise, site, poste, droits d’accès et journée de travail.</li>
        <li><strong>Activité commerciale :</strong> répertoire des clients accessible à l’agent, codes et noms des clients et de leurs sites, articles et variantes, stocks, prix, taxes, remises, bonus, quantités, montants encaissés, devises et taux, mouvements de caisse, reçus et historique des opérations.</li>
        <li><strong>Fonctionnement du service :</strong> état de synchronisation, références des opérations, dates, erreurs ou conflits à résoudre. Les connexions réseau exposent également l’adresse IP aux serveurs concernés. Si la présence mobile est activée par l’entreprise et que la synchronisation est autorisée, le service reçoit les informations de session nécessaires pour signaler la présence de l’agent.</li>
        <li><strong>Réglages de l’appareil :</strong> préférences d’affichage et d’impression, nom et identifiant de l’imprimante configurée. Le diagnostic d’une imprimante peut afficher localement le modèle du terminal, sa version Android et l’état du service d’impression ; vous pouvez communiquer ces informations au support à votre initiative.</li>
      </ul>

      <h2>Pourquoi ces données sont utilisées</h2>
      <p>Ces informations servent à authentifier les agents, appliquer leurs droits, afficher le catalogue et le stock autorisés, enregistrer les ventes et les encaissements, calculer les montants, produire les reçus et assurer la reprise des opérations. Les références et états de synchronisation permettent de suivre les opérations en attente, éviter leur création en double et traiter les conflits. Les informations techniques servent à sécuriser le service, assurer son fonctionnement et répondre aux demandes d’assistance.</p>
      <p>Stock POS n’utilise pas les données commerciales pour de la publicité ciblée. Bomoi ne vend pas les données personnelles traitées par l’application.</p>

      <h2>Appareil photo, scan et imprimantes</h2>
      <p>L’accès à l’appareil photo est demandé pour scanner les codes-barres ou QR codes des articles lorsque vous ouvrez le scanner. Le scan utilise la valeur du code pour retrouver l’article ou sa variante ; il ne transmet pas un flux vidéo au serveur et n’enregistre pas les images de la caméra comme photos de vente. Vous pouvez refuser ou retirer l’autorisation dans les réglages Android et sélectionner les articles dans le catalogue.</p>
      <p>La connexion Bluetooth sert à lister les imprimantes déjà associées et à communiquer avec celle que vous choisissez. Android peut demander l’autorisation d’accès aux appareils à proximité. L’impression USB peut demander l’autorisation d’utiliser le périphérique connecté. Selon le terminal et le pilote choisi, l’impression peut aussi passer par une imprimante intégrée ou le service d’impression Android.</p>
      <p>Le contenu du reçu est envoyé à l’imprimante configurée selon votre choix d’impression manuelle ou automatique. Il peut contenir le nom du client, l’identité de l’agent et les détails de la vente. Veillez à la destination des documents et à la confidentialité du papier imprimé. Stock POS ne demande pas l’accès au carnet d’adresses du téléphone, au microphone ou à la géolocalisation pour enregistrer une vente.</p>

      <h2>Stockage local, fonctionnement hors ligne et sécurité</h2>
      <p>Le téléphone ou terminal conserve le catalogue téléchargé, les informations de session nécessaires, les réglages, le panier, l’historique disponible et les opérations en attente pour permettre le fonctionnement hors ligne et la reprise de synchronisation. Les jetons de connexion utilisent le stockage sécurisé fourni par le système ; les données métier sont conservées dans une base locale distincte des services du serveur.</p>
      <p>Les données locales sont organisées par serveur, entreprise, agent et site. Protégez le téléphone ou terminal par un verrouillage adapté, particulièrement s’il est partagé. Les échanges avec les services Bomoi en production utilisent HTTPS et les accès sont soumis à l’authentification et aux permissions du service.</p>
      <p>Les ventes enregistrées hors ligne sont transmises au service de l’entreprise lorsque la synchronisation est autorisée et que le réseau est disponible. La déconnexion ou la désinstallation ne supprime pas les opérations déjà enregistrées sur le serveur. Désinstaller l’application ou effacer ses données peut supprimer des ventes locales encore non synchronisées : vérifiez leur état avant toute intervention sur l’appareil.</p>

      <h2>Qui peut recevoir les données</h2>
      <p>Les informations sont accessibles à l’agent connecté et aux personnes habilitées de l’entreprise concernée, dans la limite de leurs droits. Les opérations et informations nécessaires à la session sont échangées avec les services Bomoi d’authentification et de gestion utilisés par l’entreprise. Les équipes et prestataires techniques intervenant pour l’hébergement, la maintenance ou l’assistance peuvent traiter les données nécessaires à leur mission.</p>
      <p>Les documents imprimés ou ouverts dans un autre service à votre demande sont communiqués à la destination que vous choisissez. Certaines informations peuvent aussi être conservées ou communiquées pour répondre à une obligation légale applicable ou à une demande d’une autorité compétente.</p>

      <h2>Conservation et demandes de suppression</h2>
      <p>Les données de compte et de fonctionnement sont conservées selon les besoins d’accès, de sécurité et d’assistance. Les données commerciales, justificatifs et traces d’opérations sont conservés selon les besoins de l’entreprise et les obligations comptables ou légales qui lui sont applicables. Les sauvegardes nécessaires à la continuité et à la sécurité suivent les règles de conservation du service concerné.</p>
      <p>Pour demander l’accès à vos données, leur rectification ou la suppression de votre compte et des données associées, contactez <SiteLink className="text-link" href={`mailto:${contact.email}?subject=Stock%20POS%20-%20Donn%C3%A9es%20personnelles`}>{contact.email}</SiteLink> et, pour les données de l’entreprise, son administrateur. Indiquez « Stock POS », votre identifiant de compte, l’entreprise concernée et l’objet de la demande. Ne transmettez jamais votre mot de passe. Une vérification de votre identité et de votre qualité pour agir peut être nécessaire.</p>
      <p>La demande est examinée avec l’entreprise concernée. Certaines pièces, écritures ou traces doivent être conservées lorsqu’une obligation légale ou la protection des droits de l’entreprise l’exige ; cette conservation est distinguée de la fermeture de l’accès au compte. La suppression du compte ne correspond donc pas à une annulation automatique des ventes ou à l’effacement de toutes les pièces comptables.</p>

      <h2>Contact et évolution de cette politique</h2>
      <p>Contact confidentialité : <SiteLink className="text-link" href={`mailto:${contact.email}`}>{contact.email}</SiteLink>. Les coordonnées de Bomoi sont également disponibles sur la <SiteLink className="text-link" href="/contact">page de contact</SiteLink>. Cette politique est mise à jour lorsque les fonctionnalités ou les traitements décrits évoluent ; sa date permet d’identifier la version consultée.</p>
      <p><SiteLink className="text-link" href="/conditions-utilisation/stock-pos/">Conditions d’utilisation de Bomoi Stock POS</SiteLink></p>
      <p><SiteLink className="text-link" href="/telechargements/bomoi-pos">Découvrir Bomoi Stock POS</SiteLink> · <SiteLink className="text-link" href="/documentation/bomoi-pos">Consulter le manuel utilisateur</SiteLink></p>
    </section>
  </main>;
}

function ClientPrivacyPage() {
  return <main className="notranslate" lang="fr" translate="no">
    <PageHero
      eyebrow="BS CLIENT · CONFIDENTIALITÉ"
      title="Politique de confidentialité de BS Client."
      intro="Les données utilisées par Bomoi Stock Client pour vous connecter à vos entreprises, consulter vos opérations et échanger avec vos interlocuteurs."
    />
    <section className="section legal" aria-label="Politique de confidentialité de BS Client">
      <p>Dernière mise à jour le <time dateTime="2026-12-02">2 décembre 2026</time>.</p>

      <h2>Le service et vos interlocuteurs</h2>
      <p>Cette politique concerne BS Client, également appelée Bomoi Stock Client ou Bomoi Stock Espace Client, dont l’identifiant Android est <code>com.bomoi.stock.customer</code>. Bomoi assure le fonctionnement du compte commun et de l’application. Chaque entreprise à laquelle votre compte est rattaché gère ses données commerciales et les autorisations de ses clients.</p>
      <p>Pour toute question sur cette politique ou sur vos données, contactez Bomoi à <SiteLink className="text-link" href={`mailto:${contact.email}`}>{contact.email}</SiteLink>. Pour une commande, une livraison, un paiement ou une pièce comptable, vous pouvez également vous adresser à l’entreprise concernée.</p>

      <h2>Les données utilisées</h2>
      <p>Le compte et le profil utilisent votre nom, votre identifiant, votre adresse e-mail, les téléphones et adresses de livraison renseignés, votre photo de profil si vous en choisissez une, ainsi que vos rattachements aux entreprises. Les informations disponibles dépendent de votre fiche client et de vos autorisations.</p>
      <p>La connexion utilise les identifiants et mots de passe que vous saisissez, les codes d’invitation, de récupération ou de sécurité nécessaires, et les justificatifs de session renvoyés par le service. Le mot de passe saisi est transmis au service d’authentification pour vérification. L’application conserve les justificatifs nécessaires à la reprise de connexion dans le coffre sécurisé du téléphone.</p>
      <p>Votre espace donne accès aux données commerciales que les entreprises vous rendent accessibles, notamment les commandes, achats, livraisons, paiements, documents, comptes, soldes, relevés et informations d’abonnement.</p>
      <p>Lorsque vous utilisez la messagerie, le service traite les messages, images et documents que vous envoyez, leurs destinataires, les appartenances aux groupes, les demandes aux services et les informations de distribution, de lecture ou de présence nécessaires aux échanges. Les contacts affichés proviennent de l’annuaire Bomoi.</p>
      <p>Les notifications utilisent un identifiant de notification lié à l’installation, la plateforme de l’appareil et les informations nécessaires pour vous signaler une activité. Les échanges réseau transmettent aussi l’adresse IP au serveur et aux services techniques concernés.</p>

      <h2>À quoi servent ces données</h2>
      <p>Ces données permettent de vérifier votre identité, protéger la connexion, retrouver vos entreprises, appliquer vos permissions et les conditions de vos abonnements, afficher votre situation commerciale, traiter les informations que vous envoyez et acheminer vos échanges et notifications. Les informations de connexion et les contrôles de sécurité permettent également de limiter les accès abusifs et de diagnostiquer les difficultés d’accès.</p>

      <h2>Les destinataires et services techniques</h2>
      <p>Vos données sont accessibles à votre compte, aux personnes habilitées de l’entreprise concernée et aux interlocuteurs que vous choisissez pour vos échanges, selon les permissions et le périmètre du service. Les équipes et prestataires techniques intervenant sur le service peuvent traiter les informations nécessaires à son hébergement, à sa maintenance et à son assistance.</p>
      <p>Lorsque les notifications sont activées, leur acheminement fait intervenir Expo et, sur Android, Firebase Cloud Messaging de Google. Ces services traitent les identifiants techniques et le contenu de notification qui leur est transmis. Selon vos réglages du téléphone, une notification peut apparaître sur l’écran verrouillé. Les liens suivants présentent les pratiques de ces prestataires.</p>
      <p><a className="text-link" href="https://expo.dev/privacy" target="_blank" rel="noreferrer">Confidentialité Expo</a> · <a className="text-link" href="https://firebase.google.com/support/privacy" target="_blank" rel="noreferrer">Confidentialité Firebase</a></p>

      <h2>Photos, appareil photo et notifications</h2>
      <p>Vous choisissez les images à utiliser comme photo de profil ou à joindre à un échange. L’appareil photo est sollicité lorsque vous choisissez de prendre une photo, avec l’autorisation du téléphone. Les images sélectionnées sont préparées dans l’application puis transmises lorsque vous confirmez leur envoi ou leur enregistrement.</p>
      <p>Vous pouvez gérer les autorisations de l’appareil photo et des notifications dans les réglages Android. L’application permet également de gérer l’activation des notifications dans ses paramètres.</p>

      <h2>Stockage sur le téléphone et sécurité</h2>
      <p>Les consultations, messages, images et éléments en attente de synchronisation peuvent être conservés sur le téléphone pour permettre la reprise et les fonctionnalités hors ligne. Les données locales sont organisées par compte et entreprise. Protégez l’accès à votre appareil, notamment lorsqu’il est partagé.</p>
      <p>Les justificatifs de connexion de l’application native sont conservés dans le coffre sécurisé Android. Les communications avec les services de production Bomoi utilisent HTTPS. L’accès aux données du serveur reste soumis à l’authentification, aux permissions et aux contrôles de l’entreprise.</p>

      <h2>Conservation et demandes de suppression</h2>
      <p>Pour demander la suppression de votre compte et des données associées, consultez la <SiteLink className="text-link" href="https://app.bomoi.cd/suppression-compte/bs-client">page de suppression du compte BS Client</SiteLink>, accessible sans connexion, même après désinstallation. La politique, les durées et le contact sont publiés dans Bomoi Web. Les demandes y sont enregistrées et leur réponse est consultable par un lien confidentiel de suivi. Le propriétaire traite les données dans les services concernés avant de clôturer la demande ; aucune purge automatique sous 90 jours n’est annoncée.</p>
      <p>Les données du compte commun sont conservées pour assurer votre accès et gérer vos rattachements. La conservation des pièces commerciales, paiements, relevés et historiques dépend de leur utilité pour la relation avec l’entreprise et de ses obligations légales, comptables ou de traitement des litiges. Les justificatifs de session suivent leur durée de validité et peuvent être révoqués.</p>
      <p>Pour demander l’accès, la correction ou la suppression de vos données, ou la suppression de votre compte BS Client, écrivez à <SiteLink className="text-link" href={`mailto:${contact.email}?subject=Demande%20relative%20aux%20donn%C3%A9es%20BS%20Client`}>{contact.email}</SiteLink> en précisant votre identifiant ou e-mail de compte, l’entreprise concernée et votre demande. Une vérification d’identité peut être nécessaire. Envoyez uniquement les informations utiles à l’identification du compte.</p>
      <p>La réponse à votre demande précise les données concernées et, le cas échéant, celles dont la conservation est nécessaire ainsi que le motif applicable. Les pièces commerciales peuvent relever de l’entreprise qui les a établies. La déconnexion ferme l’accès sur l’appareil. La désinstallation retire l’application du téléphone. Une demande de suppression du compte et des données serveur se fait auprès de Bomoi.</p>

      <h2>Évolution de cette politique</h2>
      <p>Cette page est actualisée lorsque les fonctionnalités ou les traitements décrits évoluent. La date de mise à jour permet d’identifier l’édition consultée.</p>
      <p><SiteLink className="text-link" href="/conditions-utilisation/bs-client">Conditions d’utilisation de BS Client</SiteLink></p>
      <p><SiteLink className="text-link" href="/telechargements/bomoi-stock-client">Retrouver l’application BS Client</SiteLink></p>
    </section>
  </main>;
}

function AppContent({route}:{route:string}) { const manual = resolveManualRoute(route); if(manual)return <PosManual product={manual.product} chapterId={manual.chapterId}/>; if(route==="/documentation/bomoi-school")return <SchoolDocumentation/>; const product=products.find(item=>route===`/produits/${item.slug}`); if(product)return <ProductDetailPage product={product}/>; switch(route){case"/telechargements":return <MobileDownloadsHub/>;case"/telechargements/bomoi-exchange-pos":return <MobileDownloadsPage application="bomoi-exchange-pos"/>;case"/telechargements/bomoi-stock-client":return <MobileDownloadsPage application="bomoi-stock-client"/>;case"/telechargements/bomoi-pos":return <MobileDownloadsPage application="bomoi-pos"/>;case"/":return <HomePage/>;case"/produits":return <ProductsPage/>;case"/a-propos":return <AboutPage/>;case"/modules":return <ModulesPage/>;case"/secteurs":return <SectorsPage/>;case"/avantages":return <AdvantagesPage/>;case"/abonnements":return <PricingPage/>;case"/actualites":return <NewsPage/>;case"/documentation/bomoi-pos":return <PosManual/>;case"/documentation":return <DocumentationPage/>;case"/notes-de-version":return <ReleasesPage/>;case"/partenaires":return <PartnersPage/>;case"/demonstration":return <FormPage type="demo"/>;case"/contact":return <FormPage type="contact"/>;case"/faq":return <FAQPage/>;case"/suppression-compte/bs-client":return <ClientAccountDeletionPage/>;case"/commentaires/bs-client":return <ClientFeedbackPage/>;case"/conditions-utilisation/bs-client":return <ClientTermsPage/>;case"/conditions-utilisation/bomoi-tontine":return <TontineTermsPage/>;case"/conditions-utilisation/exchange-pos":return <ExchangePosTermsPage/>;case"/conditions-utilisation/stock-pos":return <StockPosTermsPage/>;case"/confidentialite/bomoi-tontine":return <TontinePrivacyPage/>;case"/confidentialite/sigpec-mobile":return <SigpecPrivacyPage/>;case"/confidentialite/exchange-pos":return <ExchangePosPrivacyPage/>;case"/confidentialite/stock-pos":return <StockPosPrivacyPage/>;case"/confidentialite/bs-client":return <ClientPrivacyPage/>;case"/confidentialite":return <PrivacyPage/>;default:return <><PageHero eyebrow="404" title="Cette page reste à écrire." intro="Revenez à l’accueil ou consultez la documentation Bomoi."/><div className="center section"><SiteLink className="btn" href="/">Retour à l’accueil</SiteLink></div></>}}

export default function BomoiSite({route}:{route:string}) {
  const [theme,setThemeState]=useState("dark");
  const [currentRoute,setCurrentRoute]=useState(route);
  const [navigating,setNavigating]=useState(false);
  useEffect(()=>{
    const normalize=(pathname:string)=>pathname.replace(/\/$/,"")||"/";
    let finishTimer=0;
    const showRoute=(href:string,push:boolean)=>{
      const destination=new URL(href,location.href);
      if(push&&destination.pathname===location.pathname&&destination.search===location.search){scrollTo({top:0,behavior:"smooth"});return;}
      setNavigating(true);
      const update=()=>{
        if(push)history.pushState({},"",destination.href);
        setCurrentRoute(normalize(destination.pathname));
        scrollTo({top:0,behavior:"auto"});
      };
      const documentWithTransition=document as Document&{startViewTransition?:(callback:()=>void)=>unknown};
      requestAnimationFrame(()=>{
        if(documentWithTransition.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches)documentWithTransition.startViewTransition(update);else update();
        clearTimeout(finishTimer);finishTimer=window.setTimeout(()=>setNavigating(false),320);
      });
    };
    const navigate=(event:Event)=>showRoute((event as CustomEvent<string>).detail,true);
    const restore=()=>showRoute(location.href,false);
    addEventListener("bomoi:navigate",navigate);addEventListener("popstate",restore);
    return()=>{removeEventListener("bomoi:navigate",navigate);removeEventListener("popstate",restore);clearTimeout(finishTimer)};
  },[]);
  // Synchronize the saved browser preference after hydration.
  useEffect(()=>{const saved=localStorage.getItem("bomoi-theme"); const next=saved||((matchMedia("(prefers-color-scheme: light)").matches)?"light":"dark");setThemeState(next);document.documentElement.dataset.theme=next},[]);
  useEffect(()=>{
    const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root=document.documentElement;
    const revealTargets=[...document.querySelectorAll<HTMLElement>("main > section, .site > section, .section-heading, .feature-card, .partner-logo-card, .product-screen, .sector-grid a, .benefit-grid article, .plan-card, .news-grid article, .module-group, .sector-detail article, .quote-card, .report-card, .youtube-player, .cta")];
    revealTargets.forEach((element,index)=>{
      element.classList.add("reveal-item");
      element.style.setProperty("--reveal-delay",`${Math.min(index%6,5)*70}ms`);
    });
    if(reduceMotion){revealTargets.forEach(element=>element.classList.add("is-visible"));return;}
    root.classList.add("motion-ready");
    const motionScenes=[...document.querySelectorAll<HTMLElement>(".hero-product, .real-workspace-shot, .product-screen, .youtube-player, .trust-story-card")];motionScenes.forEach(scene=>scene.classList.add("motion-scene"));
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}
    }),{threshold:.12,rootMargin:"0px 0px -7% 0px"});
    revealTargets.forEach(element=>observer.observe(element));
    let frame=0;
    const updateScroll=()=>{
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        const max=document.documentElement.scrollHeight-innerHeight;
        root.style.setProperty("--scroll-progress",String(max>0?scrollY/max:0));
        root.style.setProperty("--hero-shift",`${Math.min(scrollY*.08,48)}px`);
        motionScenes.forEach(scene=>{const rect=scene.getBoundingClientRect();const progress=Math.max(0,Math.min(1,(innerHeight-rect.top)/(innerHeight+rect.height)));scene.style.setProperty("--motion-shift",`${(progress-.5)*-24}px`);scene.style.setProperty("--motion-scale",String(1.045+Math.abs(progress-.5)*.035))});
        frame=0;
      });
    };
    updateScroll();
    addEventListener("scroll",updateScroll,{passive:true});
    return()=>{observer.disconnect();removeEventListener("scroll",updateScroll);if(frame)cancelAnimationFrame(frame);root.classList.remove("motion-ready");motionScenes.forEach(scene=>scene.classList.remove("motion-scene"))};
  },[currentRoute]);
  const setTheme=(next:string)=>{setThemeState(next);document.documentElement.dataset.theme=next;localStorage.setItem("bomoi-theme",next)};
  const docs=currentRoute.startsWith("/documentation");
  return <div className="site"><div className="scroll-progress" aria-hidden="true"/><div className={navigating?"route-loader active":"route-loader"} role="status" aria-live="polite" aria-label={navigating?"Chargement de la page":""}><span/><i/><i/><i/></div><Header theme={theme} setTheme={setTheme} route={currentRoute}/><AppContent route={currentRoute}/>{!docs&&<Footer/>}<BackToTopButton/><WhatsAppButton/></div>;
}
