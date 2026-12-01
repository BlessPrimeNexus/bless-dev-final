// Ajoutez ou modifiez une application ici. Aucune autre modification n'est nécessaire.
// Icône : déposez un fichier dans /public/apps/<slug>.png puis renseignez `icon`.
export type L = { fr: string; en: string };
export type Status = "available" | "dev" | "tbd";
export type Project = {
  slug: string;
  name: string;
  category: L;
  status: Status;
  description: L;
  features?: L[];
  url?: string;
  icon?: string;
  screenshot?: string; // ex. "/apps/shots/litora-1.jpg" : s'affiche automatiquement dans la carte
  hue: number; // teinte du visuel de remplacement
  featured?: boolean;
};


const tbd: L = { fr: "À préciser", en: "To be specified" };

export const projects: Project[] = [
  {
    slug: "medi-reminder",
    icon: "/apps/medi-reminder.png",
    name: "Medi Reminder",
    category: { fr: "Application Android · Santé", en: "Android app · Health" },
    status: "available",
    featured: true,
    url: "https://medi-reminder-site.vercel.app",
    hue: 160,
    description: {
      fr: "Medi Reminder est une application Android gratuite, en français, conçue pour aider à suivre ses traitements au quotidien. Elle fonctionne hors ligne et ne demande aucune création de compte. Elle s'adresse aux patients, à leurs proches aidants et à toute personne qui gère plusieurs traitements. Elle ne remplace jamais un avis médical : elle aide à organiser les prises et à garder une trace fiable.",
      en: "Medi Reminder is a free Android app in French, designed to help people follow their treatments day to day. It works offline and requires no account. It is made for patients, their caregivers and anyone managing several treatments. It never replaces medical advice: it helps organize doses and keep a reliable record.",
    },
    features: [
      { fr: "Rappels de médicaments avec alarmes", en: "Medication reminders with alarms" },
      { fr: "Suivi des prises et des oublis", en: "Tracking of taken and missed doses" },
      { fr: "Statistiques : taux de prise et séries", en: "Statistics: adherence rate and streaks" },
      { fr: "Notifications aux proches aidants par SMS ou WhatsApp", en: "Caregiver notifications via SMS or WhatsApp" },
      { fr: "Rapports pour médecins et pharmaciens", en: "Reports for doctors and pharmacists" },
      { fr: "Rappels de rendez-vous", en: "Appointment reminders" },
      { fr: "Assistant intégré", en: "Built-in assistant" },
    ],
  },
  {
    slug: "mayelia-kodex",
    icon: "/apps/mayelia-kodex.png",
    name: "Mayelia Kodex",
    category: { fr: "Apprentissage du code", en: "Coding education" },
    status: "tbd",
    hue: 28,
    description: {
      fr: "Mayelia Kodex est l'espace d'apprentissage de Mayelia. Il rassemble CODELINGO, une application qui guide pas à pas l'apprentissage de la programmation, pour débuter sans se sentir perdu. L'objectif : rendre le code accessible à tous, avec une progression claire d'une étape à la suivante.",
      en: "Mayelia Kodex is Mayelia's learning space. It brings together CODELINGO, an app that guides learners step by step through programming, so beginners never feel lost. The goal: make coding accessible to everyone, with a clear progression from one step to the next.",
    },
  },
  {
    slug: "grin",
    icon: "/apps/grin.png",
    name: "Grin",
    category: { fr: "Statuts & humour", en: "Statuses & humour" },
    status: "tbd",
    hue: 95,
    description: {
      fr: "GRIN est le studio des statuts drôles de Mayelia. Il permet de créer et de partager des messages qui font sourire, dans une interface colorée et simple à prendre en main.",
      en: "GRIN is Mayelia's studio for funny statuses. It lets you create and share messages that make people smile, in a colorful interface that is simple to pick up.",
    },
  },
  {
    slug: "passlock",
    icon: "/apps/passlock.png",
    name: "PASSLOCK",
    category: { fr: "Sécurité · Gestionnaire de mots de passe", en: "Security · Password manager" },
    status: "tbd",
    hue: 250,
    description: {
      fr: "PASSLOCK est un gestionnaire de mots de passe de Mayelia, conçu pour garder vos accès protégés et faciles à retrouver. Une seule application pour ne plus avoir à retenir chaque mot de passe.",
      en: "PASSLOCK is Mayelia's password manager, designed to keep your access protected and easy to find. One app so you no longer have to remember every password.",
    },
  },
  {
    slug: "formexa",
    icon: "/apps/formexa.png",
    name: "Formexa",
    category: { fr: "Productivité · Fichiers", en: "Productivity · Files" },
    status: "tbd",
    hue: 205,
    description: {
      fr: "Formexa est le studio de fichiers de Mayelia. Il regroupe la gestion de vos documents du quotidien dans une application pensée pour un usage simple et rapide sur mobile.",
      en: "Formexa is Mayelia's file studio. It brings your everyday document handling together in an app designed for simple, fast use on mobile.",
    },
  },
  {
    slug: "nexobless-forge",
    icon: "/apps/nexobless-forge.png",
    name: "NEXOBLESS FORGE",
    category: { fr: "Outils développeur · Cloud", en: "Developer tools · Cloud" },
    status: "tbd",
    hue: 15,
    description: {
      fr: "NEXOBLESS FORGE compile vos projets Flutter dans le cloud. Vous n'avez pas besoin d'installer un environnement de développement lourd sur votre appareil pour générer vos applications.",
      en: "NEXOBLESS FORGE compiles your Flutter projects in the cloud. You don't need a heavy development environment installed on your device to build your apps.",
    },
  },
  {
    slug: "apihub",
    icon: "/apps/apihub.png",
    name: "APIHUB",
    category: { fr: "Outils développeur · API", en: "Developer tools · APIs" },
    status: "tbd",
    hue: 275,
    description: {
      fr: "APIHUB est un espace de travail mobile pour concevoir, tester, documenter et surveiller vos API, directement depuis votre téléphone.",
      en: "APIHUB is a mobile workspace to design, test, document and monitor your APIs, straight from your phone.",
    },
    features: [
      { fr: "Constructeur d'API : endpoints et réponses sans écrire de code", en: "API builder: endpoints and responses without writing code" },
      { fr: "Testeur de requêtes HTTP et analyse des réponses", en: "HTTP request tester and response analysis" },
      { fr: "Documentation OpenAPI 3.1 générée depuis vos endpoints", en: "OpenAPI 3.1 documentation generated from your endpoints" },
      { fr: "Surveillance : disponibilité, erreurs et alertes", en: "Monitoring: availability, errors and alerts" },
      { fr: "Collections et tests : importer, exporter et automatiser", en: "Collections and tests: import, export and automate" },
      { fr: "Environnements : développement, test, production, variables et secrets", en: "Environments: development, testing, production, variables and secrets" },
    ],
  },
  {
    slug: "kinevo",
    icon: "/apps/kinevo.png",
    name: "KINEVO",
    category: { fr: "Streaming & découverte", en: "Streaming & discovery" },
    status: "tbd",
    hue: 340,
    description: {
      fr: "KINEVO est une application de streaming et de découverte, un produit Mayelia. Elle invite à explorer de nouveaux contenus et à découvrir ce qui vous plaît.",
      en: "KINEVO is a streaming and discovery app, a Mayelia product. It invites you to explore new content and discover what you like.",
    },
  },
  {
    slug: "quotia",
    icon: "/apps/quotia.png",
    name: "Quotia",
    category: { fr: "Citations · Communauté", en: "Quotes · Community" },
    status: "tbd",
    hue: 45,
    description: {
      fr: "Quotia rassemble plus de 1 000 citations du monde entier : anime, films, philosophie, littérature, sport, proverbes. Lisez, partagez et publiez les vôtres avec la communauté.",
      en: "Quotia gathers over 1,000 quotes from around the world: anime, films, philosophy, literature, sport, proverbs. Read, share and publish your own with the community.",
    },
  },
  {
    slug: "litora",
    icon: "/apps/litora.png",
    name: "LITORA",
    category: { fr: "Lecture & publication", en: "Reading & publishing" },
    status: "tbd",
    hue: 185,
    description: {
      fr: "LITORA est une plateforme sociale de lecture et de publication. Lisez des histoires, publiez vos propres livres chapitre par chapitre et rejoignez une communauté de lecteurs et d'auteurs.",
      en: "LITORA is a social reading and publishing platform. Read stories, publish your own books chapter by chapter and join a community of readers and authors.",
    },
    features: [
      { fr: "Lecteur confortable : taille, police et thème au choix, reprise automatique et lecture hors ligne", en: "Comfortable reader: size, font and theme of your choice, automatic resume and offline reading" },
      { fr: "Publication : éditeur intégré, ou import d'un EPUB ou d'un PDF vérifié avant publication", en: "Publishing: built-in editor, or import of an EPUB or a checked PDF before publication" },
      { fr: "Découverte par genres, tendances, recommandations et recherche", en: "Discovery by genre, trends, recommendations and search" },
      { fr: "Échanges : abonnement aux auteurs, commentaires et réactions", en: "Interaction: follow authors, comment and react" },
      { fr: "Suivi de votre bibliothèque, de vos collections et de votre progression", en: "Track your library, collections and progress" },
      { fr: "Signalements, blocage et règles claires pour un espace sûr et respectueux des droits d'auteur", en: "Reporting, blocking and clear rules for a safe space that respects authors' rights" },
    ],
  },
];
