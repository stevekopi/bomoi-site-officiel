export type Product = {
  slug: string;
  name: string;
  category: string;
  kind: "platform" | "module" | "mobile";
  intro: string;
  audience: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  highlights: string[];
  features: [string, string][];
  workflow: [string, string][];
  conditions: string[];
  related: string[];
  guide?: string;
  application?: string;
};

// Descriptions checked against the Bomoi Web module guides, corresponding
// frontend screens/backend services and the three mobile repositories.
// Public availability and store publication are not inferred from source code.
export const products: Product[] = [
  {
    slug: "bomoi-web", name: "Bomoi Web", category: "LA PLATEFORME BOMOI", kind: "platform",
    intro: "Un point d’entrée pour vos activités, des espaces métier adaptés à chaque besoin. Retrouvez vos produits Bomoi dans une interface web commune, avec les accès de votre entreprise.",
    audience: "Dirigeants, responsables de site et équipes qui souhaitent organiser leurs activités dans l’environnement Bomoi.",
    image: "/bomoi-workspace.jpg", imageAlt: "Espace de travail Bomoi Web", imageCaption: "Capture de l’espace de travail Bomoi.",
    highlights: ["Des produits métier distincts", "Un accès web commun", "Des applications pour le terrain et les clients"],
    features: [
      ["Des espaces métier dédiés", "Stock pour le commerce, Exchange pour le change, Finance pour la comptabilité et la trésorerie, Projets pour le pilotage des réalisations et Tontine pour les groupes de cotisation."],
      ["Vos entreprises et vos accès", "Retrouvez les entreprises et les produits auxquels votre compte est autorisé à accéder. Chaque espace conserve ses propres données et ses règles métier."],
      ["Une organisation par site et par poste", "Les affectations des agents et les responsabilités des postes structurent les accès. Les opérations restent limitées au périmètre autorisé."],
      ["Des fonctions de gestion communes", "Selon le produit, retrouvez les paramètres de l’entreprise, les devises, la comptabilité, la trésorerie, les rapports et les contrôles d’accès."],
      ["Des échanges dans votre contexte", "Les discussions et les demandes de service des espaces compatibles accompagnent le travail des équipes, avec les droits de consultation correspondants."],
      ["Le prolongement mobile", "Stock POS et Exchange POS accompagnent les agents. BS Client donne aux clients accès aux informations que leurs entreprises leur rendent disponibles."],
    ],
    workflow: [["Choisir l’entreprise", "Retrouvez le contexte auquel votre compte est rattaché."], ["Ouvrir le produit", "Accédez à l’espace métier prévu pour votre activité."], ["Travailler dans votre périmètre", "Retrouvez les opérations, sites et fonctions autorisés."], ["Consulter les résultats", "Suivez les historiques et les rapports du produit concerné."]],
    conditions: ["Les produits et les fonctionnalités accessibles dépendent des souscriptions, des permissions et des paramètres de l’entreprise.", "Un accès commun ne signifie pas que les écritures et les données de tous les produits sont automatiquement consolidées.", "La configuration et la mise en service sont définies avec l’équipe Bomoi selon votre projet."],
    related: ["bomoi-stock", "bomoi-exchange", "bomoi-finance", "bomoi-projets", "bomoi-tontine"],
  },
  {
    slug: "bomoi-stock", name: "Bomoi Stock", category: "COMMERCE, STOCKS ET COMPTABILITÉ", kind: "module",
    intro: "Reliez votre catalogue, vos achats, vos ventes, vos livraisons et vos finances. Bomoi Stock accompagne le suivi commercial et logistique de votre entreprise, jusqu’aux écritures et aux rapports comptables.",
    audience: "Commerces, distributeurs, dépôts, pharmacies et entreprises qui gèrent des articles, des clients et des fournisseurs.",
    image: "/products/stock.jpg", imageAlt: "Illustration de cartons dans un espace de stockage", imageCaption: "Illustration de l’activité de stockage et de distribution.",
    highlights: ["Ventes au détail et en gros", "Commandes, réceptions et livraisons", "Stocks, trésorerie et comptabilité"],
    features: [
      ["Catalogue et articles", "Organisez articles, catégories, unités, variantes, prix et paramètres de taxes ou de remises selon la configuration de votre entreprise."],
      ["Achats et approvisionnement", "Suivez les fournisseurs, les commandes d’achat et les réceptions. Retrouvez les quantités et les documents associés aux opérations."],
      ["Ventes et commandes clients", "Gérez les ventes au détail ou en gros, les proformas, les commandes et leurs règlements. Consultez les états et le détail des opérations."],
      ["Stocks et inventaires", "Consultez les entrées, les sorties, les transferts et les quantités disponibles par stockage. Rapprochez l’inventaire physique des données enregistrées."],
      ["Livraisons et tournées", "Organisez les livraisons et leur suivi, retrouvez les quantités commandées, livrées et restantes, et coordonnez les participants aux tournées."],
      ["Trésorerie et comptes tiers", "Suivez les paiements, les dépôts, les retraits et les mouvements de caisse. Retrouvez les comptes auxiliaires des clients et des fournisseurs."],
      ["Comptabilité et rapports", "Consultez les journaux, les écritures, les balances et les états financiers autorisés. Les quantités physiques et les valeurs monétaires restent distinctes."],
      ["Relation avec les clients", "Les espaces clients web et BS Client donnent accès aux documents et aux comptes personnels autorisés. Stock POS prolonge la vente sur le terrain."],
    ],
    workflow: [["Préparer le catalogue", "Organisez les articles, les prix, les stockages et les accès."], ["Enregistrer les opérations", "Suivez achats, ventes et mouvements dans leur contexte métier."], ["Livrer et régler", "Retrouvez les livraisons, les paiements et les restes à traiter."], ["Contrôler l’activité", "Consultez les stocks, les comptes et les rapports."]],
    conditions: ["Les opérations dépendent des droits de l’agent, de son affectation et des ouvertures comptables applicables.", "Les espaces clients affichent uniquement les informations rendues accessibles au compte concerné.", "Les fonctions mobiles nécessitent leur application et la configuration correspondante dans Bomoi Web."],
    related: ["bomoi-stock-pos", "bomoi-stock-client", "bomoi-finance"], guide: "/documentation/bomoi-stock",
  },
  {
    slug: "bomoi-exchange", name: "Bomoi Exchange", category: "BUREAUX DE CHANGE", kind: "module",
    intro: "Organisez les opérations de votre bureau de change : cotations, achats et ventes de devises, caisses, partenaires et suivi des valorisations dans un espace métier dédié.",
    audience: "Bureaux de change, responsables de caisse et agents habilités à réaliser et contrôler les opérations de devises.",
    image: "/products/exchange.jpg", imageAlt: "Illustration de devises et de flèches d’échange", imageCaption: "Illustration de l’activité de change.",
    highlights: ["Cotation et confirmation des achats/ventes", "Caisses, transferts et partenaires", "Valeurs CDF et résultats suivis séparément"],
    features: [
      ["Achats et ventes de devises", "Préparez une opération, consultez sa cotation puis confirmez son enregistrement. Les taux applicables et les contrôles sont ceux du bureau."],
      ["Règlement multidevise", "Lorsque ce mode est utilisé, associez deux devises étrangères avec un complément CDF calculé par le système. Retrouvez l’ensemble sur un même reçu."],
      ["Taux et justificatifs", "Consultez les taux applicables et, selon le parcours, sélectionnez un taux historique autorisé. Joignez les justificatifs utiles aux opérations."],
      ["Caisses et approvisionnements", "Suivez les caisses affectées aux postes, leurs approvisionnements, leurs mouvements et les transferts autorisés entre caisses."],
      ["Partenaires et opérations tiers", "Retrouvez les comptes des partenaires et enregistrez les dépôts ou retraits autorisés, avec leurs contre-valeurs et leur historique."],
      ["Comptage et clôture", "Utilisez les coupures pour compter la caisse, consultez les écarts et effectuez les contrôles de fin de journée selon vos permissions."],
      ["Valorisations et pilotage", "Distinguez les quantités de devises, leurs valeurs CDF, les résultats réalisés et les écarts de réévaluation. Consultez les rapports du bureau."],
      ["Suivi des opérations mobiles", "Retrouvez les dossiers reçus d’Exchange POS et traitez les situations à résoudre dans le parcours web autorisé."],
    ],
    workflow: [["Préparer le guichet", "Vérifiez la journée, les taux et les affectations du poste."], ["Obtenir la cotation", "Renseignez l’opération et consultez les montants calculés."], ["Confirmer l’opération", "Enregistrez l’achat ou la vente et retrouvez son reçu."], ["Contrôler les caisses", "Suivez mouvements, comptages et rapports de journée."]],
    conditions: ["Les caisses d’une opération proviennent des affectations du poste ; elles ne sont pas choisies librement dans le formulaire d’achat ou de vente.", "Les calculs et la confirmation appliquent les contrôles du service. Les permissions et la journée ouverte restent déterminantes.", "Les résultats réalisés et les réévaluations sont des indicateurs distincts ; une variation de valeur ne constitue pas automatiquement un gain réalisé."],
    related: ["bomoi-exchange-pos", "bomoi-finance"], guide: "/documentation/bomoi-exchange",
  },
  {
    slug: "bomoi-finance", name: "Bomoi Finance", category: "COMPTABILITÉ ET TRÉSORERIE", kind: "module",
    intro: "Un espace consacré à la tenue comptable et aux opérations de trésorerie de votre entreprise, avec vos comptes, vos journaux, vos caisses et vos rapports.",
    audience: "Comptables, trésoriers et responsables financiers qui souhaitent gérer leur activité financière dans un produit dédié.",
    image: "/products/finances.jpg", imageAlt: "Illustration de la gestion financière", imageCaption: "Illustration de l’organisation financière.",
    highlights: ["Comptes, journaux et écritures", "Opérations et mouvements de trésorerie", "Rapports par site et par période"],
    features: [
      ["Plan comptable et auxiliaires", "Structurez les comptes généraux et auxiliaires utilisés dans votre espace Finance."],
      ["Calendrier comptable", "Organisez exercices, périodes et journées, avec leurs ouvertures par site et les règles de saisie associées."],
      ["Écritures et comptabilisation", "Saisissez les écritures autorisées, suivez leur comptabilisation et consultez les journaux et leurs mouvements."],
      ["Trésorerie quotidienne", "Traitez les approvisionnements, les dépôts et retraits tiers, ainsi que les opérations financières prévues par votre paramétrage."],
      ["Caisses et transferts", "Affectez les caisses aux postes, consultez leurs mouvements, réalisez les transferts autorisés et suivez les réajustements."],
      ["Devises et paramètres", "Gérez devises, taux, billetage, motifs financiers et formats de reçus selon les besoins de l’entreprise."],
      ["Rapports et contrôle", "Consultez les rapports comptables autorisés dans le site courant et sur la période retenue. Retrouvez les agents, leurs droits et les journaux d’audit."],
    ],
    workflow: [["Structurer les comptes", "Préparez le plan comptable, les journaux et les paramètres."], ["Ouvrir le contexte", "Travaillez dans le site et la période appropriés."], ["Saisir et suivre", "Enregistrez écritures et opérations de trésorerie autorisées."], ["Lire les rapports", "Contrôlez les mouvements et la situation comptable."]],
    conditions: ["Bomoi Finance possède ses propres écritures, caisses et paramètres. Cette présentation ne suppose aucune consolidation automatique des autres produits.", "Les ventes, les achats et la gestion des stocks relèvent de Bomoi Stock.", "Les saisies et rapports sont soumis aux permissions, au site et aux ouvertures comptables applicables."],
    related: ["bomoi-stock", "bomoi-exchange", "bomoi-projets"],
  },
  {
    slug: "bomoi-projets", name: "Bomoi Projets", category: "PLANIFICATION ET SUIVI DES RÉALISATIONS", kind: "module",
    intro: "Reliez vos objectifs, vos équipes, votre planning et vos budgets. Suivez les projets, les jalons et les tâches, de leur préparation à leur réalisation.",
    audience: "Chefs de projet, responsables opérationnels et organisations qui coordonnent plusieurs équipes, échéances et budgets.",
    image: "/products/project.jpg", imageAlt: "Illustration d’un organiseur de projet", imageCaption: "Illustration de la planification des projets.",
    highlights: ["Projets, jalons, tâches et progression", "Planning Gantt et responsabilités", "Budgets, engagements et paiements"],
    features: [
      ["Portefeuille de projets", "Retrouvez les projets de vos postes, leurs responsables, leur situation, leurs échéances et leur progression."],
      ["Jalons et tâches", "Décomposez les réalisations, renseignez les dates, les états et les pondérations, puis suivez l’avancement calculé."],
      ["Planning Gantt", "Consultez le planning d’un projet ou du portefeuille, adaptez l’échelle de lecture et utilisez les exports PDF disponibles."],
      ["Responsabilités", "Organisez responsables par poste, points focaux, participants et observateurs. Les autorisations déterminent les actions de chacun."],
      ["Suivi financier", "Retrouvez budgets, enveloppes, engagements, factures et paiements partiels. Suivez les montants dans la devise de chaque projet."],
      ["Fournisseurs et pièces", "Utilisez le catalogue de fournisseurs du produit et rattachez les documents utiles aux projets ou à leurs opérations financières."],
      ["Rappels et historiques", "Consultez les notifications et les rappels configurés, les changements de responsabilité et le journal des actions."],
    ],
    workflow: [["Définir le projet", "Précisez l’objectif, les responsabilités et les dates."], ["Construire les étapes", "Répartissez les jalons, les tâches et leurs pondérations."], ["Suivre les moyens", "Consultez budgets, engagements, pièces et paiements."], ["Mesurer la réalisation", "Lisez la progression, le Gantt et les indicateurs."]],
    conditions: ["Le suivi financier des projets reste distinct d’une comptabilisation automatique.", "Les montants de devises différentes ne sont pas additionnés par conversion implicite.", "L’accès aux projets, aux pièces et aux opérations dépend des responsabilités et des permissions attribuées."],
    related: ["bomoi-finance", "bomoi-web"],
  },
  {
    slug: "bomoi-tontine", name: "Bomoi Tontine", category: "TONTINES ET LIKELEMBA", kind: "module",
    intro: "Organisez vos groupes de cotisation et suivez les cycles, les parts, les échéances, les versements et les remises de cagnotte. Gestionnaires et membres disposent de vues adaptées à leur rôle.",
    audience: "Gestionnaires de tontines et de Likelemba, groupes de cotisation et membres autorisés à consulter leur propre situation.",
    image: "/products/tontine.svg", imageAlt: "Illustration d’un groupe de cotisation autour d’un cycle commun", imageCaption: "Illustration d’un cycle de cotisation collectif.",
    highlights: ["Groupes, membres et gestionnaires", "Cycles, parts, tours et cotisations", "Une consultation personnelle pour chaque membre"],
    features: [
      ["Groupes et accès", "Créez les groupes, affectez les gestionnaires et rattachez les membres aux comptes autorisés, en conservant les périmètres de chaque groupe."],
      ["Cycles et règlement", "Préparez les paramètres financiers et le règlement du cycle. Les règles appliquées sont figées lors de son activation."],
      ["Parts et tours", "Organisez les parts et l’ordre des tours bénéficiaires. Retrouvez les bénéficiaires et les montants associés aux cagnottes."],
      ["Échéances et cotisations", "Suivez le calendrier, les versements et les échéances en retard. Les pénalités restent des montants explicites et distincts."],
      ["Remises de cagnotte", "Retrouvez les décaissements liés à une part et à un tour, conformément au règlement retenu pour le cycle."],
      ["Départs et clôture", "Traitez les départs selon le règlement, tout en conservant les tours historiques. La clôture exige que les cotisations et les remises soient soldées."],
      ["Vue personnelle du membre", "Chaque membre autorisé consulte ses échéances, ses versements et ses cagnottes. La transparence collective dépend des réglages du groupe."],
    ],
    workflow: [["Créer le groupe", "Organisez les membres et les responsabilités de gestion."], ["Préparer le cycle", "Définissez les parts, le calendrier et le règlement."], ["Suivre les cotisations", "Retrouvez échéances, versements et situations à traiter."], ["Remettre et clôturer", "Suivez les cagnottes et la régularisation du cycle."]],
    conditions: ["La consultation est limitée à l’entreprise, au groupe et au rôle du compte connecté.", "L’enregistrement du suivi ne réalise pas de virement bancaire ou de transfert Mobile Money.", "Le raccordement comptable n’est pas présenté comme une fonction active dans cette édition."],
    related: ["bomoi-web", "bomoi-finance"],
  },
  {
    slug: "bomoi-stock-pos", name: "Bomoi Stock POS", category: "VENTE MOBILE · LIÉE À STOCK", kind: "mobile",
    intro: "Emportez votre point de vente sur le terrain. Retrouvez le catalogue, préparez le panier, enregistrez les ventes et imprimez les reçus depuis un téléphone, une tablette ou un terminal Android compatible.",
    audience: "Vendeurs mobiles, agents commerciaux et équipes de point de vente rattachés à Bomoi Stock.",
    image: "/products/stock-pos.svg", imageAlt: "Illustration du parcours mobile catalogue, panier et reçu", imageCaption: "Illustration du parcours de vente mobile, sans données réelles.",
    highlights: ["Catalogue et scan des articles", "Ventes au détail et en gros selon les droits", "Enregistrement local et suivi de synchronisation"],
    features: [
      ["Contexte de travail", "Retrouvez l’entreprise, le site, le poste et la journée du vendeur. L’application utilise les affectations et les paramètres définis dans Bomoi Web."],
      ["Catalogue et panier", "Recherchez les articles téléchargés et construisez le panier. Les contrôles de quantité, prix, taxes et remises suivent le paramétrage applicable."],
      ["Scan des articles", "Utilisez la caméra pour les QR et codes-barres, ou un lecteur compatible en mode clavier, sur les références présentes dans le catalogue téléchargé."],
      ["Ventes et encaissement", "Enregistrez des ventes au détail ou en gros selon les droits. Le règlement comptant utilise la devise de base ou une devise reçue autorisée."],
      ["Ventes sans connexion", "Après préparation en ligne, les ventes peuvent être conservées sur l’appareil et transmises au retour du réseau. Les situations refusées restent visibles pour résolution."],
      ["Reçus et impression", "Imprimez après enregistrement ou réimprimez depuis l’historique. Le pilote et le format doivent être compatibles avec le terminal et l’imprimante utilisés."],
      ["Caisse et finances terrain", "Consultez la caisse et accédez aux entrées, sorties et transferts autorisés. Ces opérations financières nécessitent une confirmation en ligne."],
    ],
    workflow: [["Préparer en ligne", "Ouvrez la session et actualisez les données de travail."], ["Composer le panier", "Recherchez ou scannez les articles."], ["Enregistrer la vente", "Vérifiez le règlement et conservez l’opération et son reçu."], ["Suivre la transmission", "Retrouvez l’historique et les éventuelles situations à résoudre."]],
    conditions: ["Une première connexion et un téléchargement des données sont nécessaires. La synchronisation exige un accès serveur valide.", "Les paiements partiels, mixtes et à crédit ne font pas partie du parcours d’encaissement mobile décrit ici.", "La compatibilité de l’impression se vérifie avec le modèle de terminal et d’imprimante. Les paramètres de gestion restent dans Bomoi Web."],
    related: ["bomoi-stock", "bomoi-stock-client"], guide: "/documentation/bomoi-pos", application: "/telechargements/bomoi-pos",
  },
  {
    slug: "bomoi-exchange-pos", name: "Bomoi Exchange POS", category: "GUICHET MOBILE · LIÉ À EXCHANGE", kind: "mobile",
    intro: "Retrouvez les achats et ventes de devises dans une application dédiée aux agents de change, avec cotation, justificatifs, reçus et suivi des opérations transmises à Bomoi Exchange.",
    audience: "Agents de change et responsables de guichet qui utilisent Bomoi Exchange depuis un appareil mobile.",
    image: "/products/exchange-pos.svg", imageAlt: "Illustration d’une cotation de devises sur mobile", imageCaption: "Illustration du parcours de change mobile, sans données réelles.",
    highlights: ["Achats, ventes et cotations", "Justificatifs et reçus", "Historique et suivi de transmission"],
    features: [
      ["Session et guichet", "Retrouvez l’entreprise et le site autorisés pour l’agent, avec les informations de poste et de journée nécessaires aux opérations."],
      ["Cotation de l’opération", "Préparez l’achat ou la vente avec les devises et les taux applicables. Le mode multidevise peut calculer un complément CDF."],
      ["Justificatifs", "Ajoutez les pièces autorisées depuis les fichiers, la galerie ou la caméra, puis consultez les documents rattachés à l’opération."],
      ["Historique et reçus", "Retrouvez les opérations et leur état de transmission, consultez les reçus et utilisez l’impression sur un équipement compatible."],
      ["Continuité après préparation", "L’application conserve localement les opérations réalisées avec les données préalablement téléchargées. Leur traitement serveur reste soumis aux contrôles d’Exchange."],
      ["Situations à résoudre", "Distinguez les opérations à transmettre, les dossiers reçus et les opérations comptabilisées. Les refus se traitent dans le parcours prévu, sans effacer l’opération réalisée."],
      ["Lecture de caisse", "Consultez la dernière situation téléchargée et les impacts locaux affichés séparément. Les montants en attente ne constituent pas une réservation de fonds."],
    ],
    workflow: [["Préparer le guichet", "Connectez-vous et téléchargez les données du contexte autorisé."], ["Consulter la cotation", "Vérifiez les devises et les montants de l’opération."], ["Enregistrer et remettre le reçu", "Conservez l’opération et ses pièces sur l’appareil."], ["Suivre le traitement", "Contrôlez les accusés et les dossiers à résoudre dans Exchange."]],
    conditions: ["La première connexion et le téléchargement des données exigent le réseau. Une session valide est nécessaire pour transmettre au serveur.", "Une opération conservée sur l’appareil n’est pas nécessairement déjà comptabilisée au serveur.", "L’application ne permet pas l’annulation financière mobile. Les contrôles et la résolution relèvent des parcours autorisés dans Bomoi Exchange."],
    related: ["bomoi-exchange"], guide: "/documentation/bomoi-exchange-pos", application: "/telechargements/bomoi-exchange-pos",
  },
  {
    slug: "bomoi-stock-client", name: "BS Client", category: "ESPACE CLIENT · LIÉ À STOCK", kind: "mobile",
    intro: "Donnez à vos clients un accès personnel à leur relation commerciale. BS Client, l’application Bomoi Stock Client, rassemble les documents, les comptes et les échanges que leurs entreprises leur rendent accessibles.",
    audience: "Clients des entreprises utilisant Bomoi Stock, avec un compte personnel rattaché à leur dossier commercial.",
    image: "/products/stock-client.svg", imageAlt: "Illustration des commandes, livraisons et comptes accessibles au client", imageCaption: "Illustration de l’espace client mobile, sans données réelles.",
    highlights: ["Commandes, achats et livraisons", "Paiements, comptes et relevés", "Échanges et informations de l’entreprise"],
    features: [
      ["Vos entreprises", "Retrouvez les entreprises auxquelles votre compte est rattaché et les conditions d’accès de chacune."],
      ["Commandes et achats", "Recherchez les documents autorisés et consultez lignes, montants, états et règlements enregistrés. Les achats au détail et en gros sont identifiés lorsque l’information est disponible."],
      ["Livraisons et paiements", "Retrouvez les quantités livrées ou restantes ainsi que les paiements et les documents associés à votre activité."],
      ["Comptes et relevés", "Consultez les comptes par site et par devise, les soldes et les relevés sur une période choisie, avec débits, crédits et solde progressif distincts."],
      ["Échanges avec l’entreprise", "Utilisez les discussions, groupes et services autorisés, et consultez les informations ou communiqués publiés à votre intention."],
      ["Profil personnel", "Retrouvez vos informations et lieux de livraison. Les actions autorisées permettent notamment d’ajouter un numéro de téléphone ou de préparer une photo de profil."],
      ["Consultation et personnalisation", "Recherchez dans les listes, retrouvez les données déjà téléchargées selon l’état de votre accès et choisissez le thème clair, sombre ou système."],
    ],
    workflow: [["Retrouver l’entreprise", "Ouvrez votre espace avec votre compte personnel autorisé."], ["Suivre les documents", "Consultez commandes, achats, livraisons et paiements."], ["Comprendre le compte", "Lisez le sens du solde et le détail du relevé."], ["Échanger", "Utilisez les canaux et informations rendus accessibles par l’entreprise."]],
    conditions: ["Le compte doit être lié à un client actif de l’entreprise. Chaque client consulte uniquement les données qui lui sont autorisées.", "Les documents et les soldes affichés viennent de l’entreprise ; l’application ne les recalcule pas comme de nouvelles opérations.", "Les services et les éventuels parcours de paiement dépendent de l’offre et des réglages de l’entreprise."],
    related: ["bomoi-stock", "bomoi-stock-pos"], guide: "/documentation/bomoi-stock-client", application: "/telechargements/bomoi-stock-client",
  },
];

export const productRoutes = products.map(product => `produits/${product.slug}`);
