type Seg = [string, boolean]; // [texte, italique serif]

const fr = {
  nav: { about: "À propos", skills: "Compétences", projects: "Projets", mayelia: "Mayelia", services: "Services", contact: "Contact" },
  cta: { start: "Démarrer un projet", explore: "Explorer mes projets", contact: "Me contacter", mayelia: "Découvrir MAYELIA TECHNOLOGIES", whatsapp: "Écrire sur WhatsApp", email: "Envoyer un email", visit: "Visiter le site", discover: "Découvrir le projet" },
  hero: {
    badge: "Disponible · Software Engineer",
    h: [["Je conçois des", false], ["produits numériques", true], ["qui transforment vos idées en", false], ["solutions concrètes", true]] as Seg[],
    text: "Fondateur de MAYELIA TECHNOLOGIES, je conçois des applications mobiles, des sites web et des logiciels sur mesure : de l'idée au produit en ligne.",
    slogan: "Intelligence • Innovation • Engineering",
    s1l: "Applications créées", s1v: "10", s1s: "(Mayelia)",
    s2l: "Fondateur & CEO", s2v: "Bless Dev", s2s: "(Software Engineer)",
    tagTop: "Founder & CEO", tagBottom: "Software Engineer",
    cardLabel: "Produit & code", cardValue: "10", cardText: "Bless Prime Nexus",
    portrait: "Votre photo ici",
  },
  about: {
    kicker: "Présentation & philosophie", chemin: "Le cheminement",
    title: "À l'intersection de l'ingénierie rigoureuse et de la stratégie d'impact.",
    text: "Je suis Blessing Lusakumunu, connu sous le nom de Bless Dev : développeur indépendant, créateur de produits numériques et entrepreneur technologique en République démocratique du Congo. Mon rôle dépasse la simple écriture de code : je conçois des applications, des logiciels et des solutions numériques qui transforment des idées en produits concrets, utiles et soignés.",
  },
  tech: {
    kicker: "Écosystème de travail", title: "Technologies clés",
    sub: "Sélection de frameworks et plateformes utilisés au quotidien pour garantir vélocité et scalabilité.",
    line: "Mobile · Web · Logiciel · API · Produit",
  },
  values: [
    { k: "perf", t: "Performance sans compromis", d: "Chaque milliseconde de chargement en moins améliore l'expérience. L'optimisation technique est au cœur de ma démarche.", g: "Web Vitals optimales" },
    { k: "ux", t: "Interfaces orientées produit", d: "Le design ne doit pas seulement être beau, il doit être logique. J'étudie le parcours utilisateur pour concevoir des parcours intuitifs et fluides.", g: "Design System & logique UX" },
    { k: "clarity", t: "Autonomie & Clarté", d: "Un processus fluide du premier contact jusqu'à la mise en production, avec une communication claire à chaque étape.", g: "Transparence & Rigueur" },
  ],
  teaser: {
    badge: "Mayelia Technologies",
    title: "Nous transformons vos idées en solutions numériques modernes et professionnelles.",
    text: "MAYELIA TECHNOLOGIES conçoit et développe des applications mobiles, des sites web, des logiciels et des solutions technologiques sur mesure.",
  },
  projects: {
    kicker: "Projets sélectionnés", t1: "Des applications conçues pour", t2: "servir le quotidien.",
    sub: "Découvrez les produits numériques que je conçois sous MAYELIA TECHNOLOGIES.",
    statusLabel: "Statut",
    status: { available: "Disponible", dev: "En développement", tbd: "À préciser" },
    back: "Tous les projets", featuresTitle: "Fonctionnalités",
    disclaimer: "Medi Reminder est un outil d'aide au suivi et ne remplace pas l'avis d'un professionnel de santé.",
    soon: "Les captures d'écran et la présentation détaillée seront ajoutées prochainement.",
    screenshot: "Capture à venir",
    prev: "Précédent", next: "Suivant",
    gallery: "Aperçu de l'application", version: "Version", close: "Fermer", enlarge: "Agrandir la capture",
  },
  mayelia: {
    kicker: "Mon entreprise", title: "MAYELIA TECHNOLOGIES",
    vision: "Concevoir et développer des solutions numériques sur mesure, avec rigueur d'ingénierie et sens du produit, depuis la RD Congo pour le monde entier.",
    relTitle: "Comment tout s'articule",
    rel: ["Bless Dev : la personne et l'ingénieur", "Bless Prime Nexus : l'identité entrepreneuriale", "MAYELIA TECHNOLOGIES : l'entreprise qui livre les solutions"],
    areas: ["Applications mobiles", "Création de sites web", "Développement de logiciels", "Solutions technologiques sur mesure", "Ingénierie logicielle", "Conception de produits numériques", "Innovation technologique"],
    areasTitle: "Domaines d'intervention", youtube: "Chaîne YouTube",
  },
  services: {
    kicker: "Ce que je propose", title: "Services",
    items: [
      { t: "Création de sites web", d: "Sites vitrines et plateformes rapides, optimisés pour le référencement et le mobile." },
      { t: "Applications Android", d: "Applications mobiles complètes, pensées pour l'usage réel et les connexions limitées." },
      { t: "Développement logiciel", d: "Logiciels robustes et maintenables, conçus autour de vos processus." },
      { t: "Plateformes numériques", d: "Produits web structurés, de la conception à la mise en ligne." },
      { t: "Intégration d'API", d: "Connexion fiable de vos outils et services entre eux." },
      { t: "Solutions personnalisées", d: "Une réponse technique sur mesure à votre besoin spécifique." },
    ],
  },
  contact: {
    kicker: "Collaborons ensemble", t1: "Bâtissons votre", t2: "prochain produit.",
    text: "Afin de garantir un niveau d'engagement maximal, je parle directement avec chaque porteur de projet. Discutons de votre feuille de route stratégique.",
    email: "Email professionnel", wa: "WhatsApp prioritaire", channel: "Chaîne WhatsApp", copy: "Copier", copied: "Copié", social: "Réseaux sociaux",
  },
  footer: { nav: "Liens", follow: "Suivre", top: "Retour en haut", rights: "Tous droits réservés.", lang: "Langue", theme: "Thème" },
  a11y: { theme: "Changer de thème", lang: "Changer de langue", wa: "Contacter sur WhatsApp" },
};
export type Dict = typeof fr;

const en: Dict = {
  nav: { about: "About", skills: "Skills", projects: "Projects", mayelia: "Mayelia", services: "Services", contact: "Contact" },
  cta: { start: "Start a project", explore: "Explore my projects", contact: "Contact me", mayelia: "Discover MAYELIA TECHNOLOGIES", whatsapp: "Message on WhatsApp", email: "Send an email", visit: "Visit the website", discover: "Discover the project" },
  hero: {
    badge: "Available · Software Engineer",
    h: [["I build", false], ["digital products", true], ["that turn your ideas into", false], ["real solutions", true]] as Seg[],
    text: "Founder of MAYELIA TECHNOLOGIES, I design mobile apps, websites and custom software: from the idea to a live product.",
    slogan: "Intelligence • Innovation • Engineering",
    s1l: "Apps created", s1v: "10", s1s: "(Mayelia)",
    s2l: "Founder & CEO", s2v: "Bless Dev", s2s: "(Software Engineer)",
    tagTop: "Founder & CEO", tagBottom: "Software Engineer",
    cardLabel: "Product & code", cardValue: "10", cardText: "Bless Prime Nexus",
    portrait: "Your photo here",
  },
  about: {
    kicker: "Introduction & philosophy", chemin: "The journey",
    title: "At the intersection of rigorous engineering and product creation.",
    text: "I'm Blessing Lusakumunu, known as Bless Dev: an independent developer, digital product creator and tech entrepreneur in the Democratic Republic of the Congo. My role goes beyond writing code: I design applications, software and digital solutions that turn ideas into concrete, useful and polished products.",
  },
  tech: {
    kicker: "Working ecosystem", title: "Key technologies",
    sub: "Frameworks and platforms used every day to guarantee speed and scalability.",
    line: "Mobile · Web · Software · API · Product",
  },
  values: [
    { k: "perf", t: "Performance without compromise", d: "Every millisecond of loading time saved improves the experience. Technical optimization is at the heart of my approach.", g: "Optimal Web Vitals" },
    { k: "ux", t: "Product-oriented interfaces", d: "Design must be logical, not just beautiful. I study the user journey to create intuitive and fluid experiences.", g: "Design System & UX logic" },
    { k: "clarity", t: "Autonomy & clarity", d: "A smooth process from first contact to production, with clear communication at every step.", g: "Transparency & rigor" },
  ],
  teaser: {
    badge: "Mayelia Technologies",
    title: "We turn your ideas into modern, professional digital solutions.",
    text: "MAYELIA TECHNOLOGIES designs and builds mobile applications, websites, software and custom technology solutions.",
  },
  projects: {
    kicker: "Selected projects", t1: "Applications built to", t2: "serve everyday life.",
    sub: "Discover the digital products I build under MAYELIA TECHNOLOGIES.",
    statusLabel: "Status",
    status: { available: "Available", dev: "In development", tbd: "To be specified" },
    back: "All projects", featuresTitle: "Features",
    disclaimer: "Medi Reminder is a tracking aid and does not replace the advice of a healthcare professional.",
    soon: "Screenshots and a detailed presentation will be added soon.",
    screenshot: "Screenshot coming soon",
    prev: "Previous", next: "Next",
    gallery: "App preview", version: "Version", close: "Close", enlarge: "Enlarge screenshot",
  },
  mayelia: {
    kicker: "My company", title: "MAYELIA TECHNOLOGIES",
    vision: "Design and build custom digital solutions with engineering rigor and product sense, from DR Congo to the whole world.",
    relTitle: "How it all fits together",
    rel: ["Bless Dev: the person and the engineer", "Bless Prime Nexus: the entrepreneurial identity", "MAYELIA TECHNOLOGIES: the company delivering the solutions"],
    areas: ["Mobile applications", "Website creation", "Software development", "Custom technology solutions", "Software engineering", "Digital product design", "Technological innovation"],
    areasTitle: "Areas of work", youtube: "YouTube channel",
  },
  services: {
    kicker: "What I offer", title: "Services",
    items: [
      { t: "Website creation", d: "Showcase sites and fast platforms, optimized for search and mobile." },
      { t: "Android applications", d: "Complete mobile apps designed for real use and limited connections." },
      { t: "Software development", d: "Robust, maintainable software built around your processes." },
      { t: "Digital platforms", d: "Structured web products, from design to launch." },
      { t: "API integration", d: "Reliable connection between your tools and services." },
      { t: "Custom solutions", d: "A tailored technical answer to your specific need." },
    ],
  },
  contact: {
    kicker: "Let's work together", t1: "Let's build your", t2: "next product.",
    text: "To guarantee maximum commitment, I speak directly with every project owner. Let's discuss your strategic roadmap.",
    email: "Professional email", wa: "Priority WhatsApp", channel: "WhatsApp channel", copy: "Copy", copied: "Copied", social: "Social networks",
  },
  footer: { nav: "Links", follow: "Follow", top: "Back to top", rights: "All rights reserved.", lang: "Language", theme: "Theme" },
  a11y: { theme: "Toggle theme", lang: "Switch language", wa: "Contact on WhatsApp" },
};

export const dict = { fr, en };
export type Lang = keyof typeof dict;
