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
      fr: "Application Android gratuite, en français, qui fonctionne hors ligne et sans création de compte pour aider à ne jamais oublier une prise de médicament.",
      en: "A free Android app in French that works offline with no account required, helping people never miss a medication.",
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
      fr: "Mayelia Kodex est l'espace d'apprentissage de Mayelia : apprendre à coder, pas à pas. Il réunit l'application CODELINGO, qui accompagne chaque étape.",
      en: "Mayelia Kodex is Mayelia's learning space: learn to code, step by step. It brings together the CODELINGO app, which guides every step.",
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
      fr: "GRIN est le studio des statuts drôles, conçu pour créer des statuts qui font sourire.",
      en: "GRIN is the studio for funny statuses, designed to create statuses that make people smile.",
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
      fr: "PASSLOCK est un gestionnaire de mots de passe qui protège vos accès dans une application simple à prendre en main.",
      en: "PASSLOCK is a password manager that keeps your access protected in an app that is simple to use.",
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
      fr: "Formexa est le studio de fichiers de Mayelia, pensé pour vos documents du quotidien.",
      en: "Formexa is Mayelia's file studio, designed for your everyday documents.",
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
      fr: "NEXOBLESS FORGE compile vos projets Flutter dans le cloud.",
      en: "NEXOBLESS FORGE compiles your Flutter projects in the cloud.",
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
      fr: "KINEVO est une application de streaming et de découverte, un produit Mayelia.",
      en: "KINEVO is a streaming and discovery app, a Mayelia product.",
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
