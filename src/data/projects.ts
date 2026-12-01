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
  tagline?: L;
  version?: string;
  screenshots?: { src: string; alt: L }[]; // captures d'écran affichées sur la carte et dans la galerie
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
    tagline: { fr: "Apprendre à coder, pas à pas.", en: "Learn to code, step by step." },
    version: "1.43.0 (52)",
    status: "tbd",
    hue: 250,
    screenshots: [
      { src: "/apps/shots/kodex-01-accueil.jpg", alt: { fr: "Accueil : focus du jour, série, XP et semaine d'apprentissage", en: "Home: focus of the day, streak, XP and weekly learning" } },
      { src: "/apps/shots/kodex-02-parcours.jpg", alt: { fr: "Mes parcours : liste des langages et technologies, avec la progression", en: "My paths: list of languages and technologies, with progress" } },
      { src: "/apps/shots/kodex-03-parcours-detail.jpg", alt: { fr: "Détail d'un parcours : unités, leçons, niveau et reprise", en: "Path details: units, lessons, level and resume" } },
      { src: "/apps/shots/kodex-04-succes.jpg", alt: { fr: "Succès : niveau, XP, badges et trophées", en: "Achievements: level, XP, badges and trophies" } },
      { src: "/apps/shots/kodex-05-profil.jpg", alt: { fr: "Profil : parcours en cours, précision et meilleure série", en: "Profile: current path, accuracy and best streak" } },
      { src: "/apps/shots/kodex-06-langages.jpg", alt: { fr: "Langages : Kotlin, Flutter & Dart, HTML, CSS, JavaScript, Python", en: "Languages: Kotlin, Flutter & Dart, HTML, CSS, JavaScript, Python" } },
    ],
    description: {
      fr: "Mayelia Kodex est l'espace d'apprentissage de Mayelia. Il regroupe CODELINGO, une application qui enseigne la programmation pas à pas : des bases d'Internet jusqu'à des niveaux avancés. Chaque parcours est découpé en unités et leçons, avec une progression suivie, des séries quotidiennes, de l'XP et des badges pour garder le rythme.",
      en: "Mayelia Kodex is Mayelia's learning space. It brings together CODELINGO, an app that teaches programming step by step: from the basics of the Internet to advanced levels. Each path is split into units and lessons, with tracked progress, daily streaks, XP and badges to keep you going.",
    },
    features: [
      { fr: "19 parcours : Internet, algorithmique et logique, TypeScript, React, PHP, Kotlin, Flutter & Dart, HTML, CSS, JavaScript, Python, API, Git et GitHub, PostgreSQL, MySQL, MongoDB, Firebase, Laravel, React Native", en: "19 paths: Internet, algorithms and logic, TypeScript, React, PHP, Kotlin, Flutter & Dart, HTML, CSS, JavaScript, Python, API, Git and GitHub, PostgreSQL, MySQL, MongoDB, Firebase, Laravel, React Native" },
      { fr: "Chaque parcours : 10 unités, 21 leçons, du niveau débutant à intermédiaire", en: "Each path: 10 units, 21 lessons, from beginner to intermediate level" },
      { fr: "Focus du jour et reprise de la leçon en cours", en: "Focus of the day and resume your current lesson" },
      { fr: "Suivi de progression par parcours et de leçons validées", en: "Progress tracking per path and completed lessons" },
      { fr: "Séries quotidiennes et semaine d'apprentissage", en: "Daily streaks and a weekly learning calendar" },
      { fr: "XP, niveaux et barre de progression vers le niveau suivant", en: "XP, levels and a progress bar toward the next level" },
      { fr: "Badges et trophées à débloquer (bronze, argent, or)", en: "Badges and trophies to unlock (bronze, silver, gold)" },
      { fr: "Profil avec parcours en cours, précision, meilleure série et réglages du compte", en: "Profile with current path, accuracy, best streak and account settings" },
    ],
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
    tagline: { fr: "Build. Test. Manage. Scale.", en: "Build. Test. Manage. Scale." },
    version: "1.0.0 (1)",
    status: "tbd",
    hue: 275,
    screenshots: [
      { src: "/apps/shots/apihub-01-tableau-de-bord.jpg", alt: { fr: "Tableau de bord : requêtes, taux de succès et erreurs", en: "Dashboard: requests, success and error rates" } },
      { src: "/apps/shots/apihub-02-projets.jpg", alt: { fr: "Projets : regroupez vos API et environnements", en: "Projects: group your APIs and environments" } },
      { src: "/apps/shots/apihub-03-constructeur.jpg", alt: { fr: "Constructeur d'API : définissez endpoints et réponses", en: "API builder: define endpoints and responses" } },
      { src: "/apps/shots/apihub-04-testeur.jpg", alt: { fr: "Testeur de requêtes HTTP", en: "HTTP request tester" } },
      { src: "/apps/shots/apihub-05-espace-travail.jpg", alt: { fr: "Espace de travail : documentation, surveillance, collections et tests", en: "Workspace: documentation, monitoring, collections and tests" } },
      { src: "/apps/shots/apihub-06-fonctionnalites.jpg", alt: { fr: "Fonctionnalités : constructeur, testeur, documentation, surveillance, collections et environnements", en: "Features: builder, tester, documentation, monitoring, collections and environments" } },
    ],
    description: {
      fr: "APIHUB est un espace de travail mobile pour concevoir, tester, documenter et surveiller vos API, directement depuis votre téléphone. Créez endpoints et réponses sans écrire de code, envoyez vos requêtes HTTP, générez la documentation et suivez la disponibilité de vos services. Tout fonctionne hors ligne sur votre appareil.",
      en: "APIHUB is a mobile workspace to design, test, document and monitor your APIs, straight from your phone. Create endpoints and responses without writing code, send HTTP requests, generate documentation and track the availability of your services. Everything works offline on your device.",
    },
    features: [
      { fr: "Constructeur d'API : endpoints, réponses et authentification sans écrire de code", en: "API builder: endpoints, responses and authentication without writing code" },
      { fr: "Testeur de requêtes : GET, en-têtes, corps, authentification et analyse des réponses", en: "Request tester: GET, headers, body, authentication and response analysis" },
      { fr: "Documentation OpenAPI 3.1 générée depuis vos endpoints", en: "OpenAPI 3.1 documentation generated from your endpoints" },
      { fr: "Surveillance : disponibilité, erreurs et alertes avec votre serveur", en: "Monitoring: availability, errors and alerts with your server" },
      { fr: "Collections et tests automatisés, historique des requêtes", en: "Collections and automated tests, request history" },
      { fr: "Environnements : développement, test, production, variables et secrets", en: "Environments: development, testing, production, variables and secrets" },
      { fr: "Outils : assistant IA, clés API et générateur de données de test", en: "Tools: AI assistant, API keys and test data generator" },
      { fr: "Hors ligne : tout fonctionne sur votre appareil ; vos API ne tournent en ligne qu'après publication sur votre serveur APIHUB", en: "Offline: everything works on your device; your APIs only run online after publishing to your APIHUB server" },
      { fr: "Sécurité : vos secrets sont protégés par le Keystore Android", en: "Security: your secrets are protected by the Android Keystore" },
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
    tagline: { fr: "Read. Write. Connect.", en: "Read. Write. Connect." },
    version: "1.0.0 (1)",
    status: "tbd",
    hue: 185,
    screenshots: [
      { src: "/apps/shots/litora-01-accueil.jpg", alt: { fr: "Accueil : recherche, genres, livre à la une et reprise de lecture", en: "Home: search, genres, featured book and resume reading" } },
      { src: "/apps/shots/litora-02-decouvrir.jpg", alt: { fr: "Découvrir : genres, populaires, nouveautés et bibliothèque libre", en: "Discover: genres, popular, new releases and free library" } },
      { src: "/apps/shots/litora-03-tendances.jpg", alt: { fr: "Tendances littéraires et nouveaux livres", en: "Literary trends and new books" } },
      { src: "/apps/shots/litora-04-profil.jpg", alt: { fr: "Profil : rôles auteur et lecteur, à propos, abonnés et abonnements", en: "Profile: author and reader roles, about, followers and following" } },
      { src: "/apps/shots/litora-05-espace-auteur.jpg", alt: { fr: "Espace auteur et onglets Livres, Publications, Lectures et Collections", en: "Author space and Books, Posts, Reads and Collections tabs" } },
      { src: "/apps/shots/litora-06-a-propos.jpg", alt: { fr: "À propos de LITORA : Read. Write. Connect.", en: "About LITORA: Read. Write. Connect." } },
      { src: "/apps/shots/litora-07-fonctionnalites.jpg", alt: { fr: "Lire, publier, découvrir, échanger, suivre et protéger", en: "Read, publish, discover, interact, track and protect" } },
      { src: "/apps/shots/litora-08-parametres.jpg", alt: { fr: "Paramètres : notifications, aide et informations, compte", en: "Settings: notifications, help and information, account" } },
      { src: "/apps/shots/litora-09-confidentialite.jpg", alt: { fr: "Politique de confidentialité", en: "Privacy policy" } },
      { src: "/apps/shots/litora-10-securite-droits.jpg", alt: { fr: "Sécurité, droits des utilisateurs et protection des mineurs", en: "Security, user rights and protection of minors" } },
      { src: "/apps/shots/litora-11-mayelia.jpg", alt: { fr: "Édité par Mayelia", en: "Published by Mayelia" } },
    ],
    description: {
      fr: "LITORA est une plateforme sociale de lecture et de publication, éditée par Mayelia. Lisez des histoires, publiez vos propres livres chapitre par chapitre et rejoignez une communauté de lecteurs et d'auteurs. L'accueil réunit la recherche, les genres, un livre à la une, la reprise de lecture, les tendances littéraires et les nouveaux livres. Une bibliothèque libre propose des romans, de l'histoire et des documentaires du domaine public, à lire gratuitement. Chaque membre dispose d'un profil de lecteur et d'auteur, avec abonnés, abonnements, collections et un espace auteur pour publier.",
      en: "LITORA is a social reading and publishing platform, published by Mayelia. Read stories, publish your own books chapter by chapter and join a community of readers and authors. The home screen brings together search, genres, a featured book, resume reading, literary trends and new books. A free library offers novels, history and documentaries from the public domain, free to read. Every member has a reader and author profile, with followers, following, collections and an author space to publish.",
    },
    features: [
      { fr: "Lire : lecteur confortable avec taille, police et thème au choix, reprise automatique et lecture hors ligne", en: "Read: comfortable reader with size, font and theme of your choice, automatic resume and offline reading" },
      { fr: "Publier : éditeur soigné, ou import d'un EPUB ou d'un PDF vérifié avant publication, chapitre par chapitre", en: "Publish: polished editor, or import of an EPUB or a checked PDF before publication, chapter by chapter" },
      { fr: "Découvrir : genres (littérature africaine, action, spiritualité, jeunesse, biographie, éducation, histoire, poésie), populaires, nouveautés, tendances et recherche par titre, auteur ou série", en: "Discover: genres (African literature, action, spirituality, youth, biography, education, history, poetry), popular, new releases, trends and search by title, author or series" },
      { fr: "Bibliothèque libre : romans, histoire et documentaires du domaine public, à lire gratuitement", en: "Free library: novels, history and documentaries from the public domain, free to read" },
      { fr: "Échanger : abonnement aux auteurs, commentaires, réactions et messages", en: "Interact: follow authors, comment, react and send messages" },
      { fr: "Suivre : bibliothèque, collections, progression et statistiques de lecture", en: "Track: library, collections, progress and reading statistics" },
      { fr: "Profil : rôles auteur et lecteur, abonnés, abonnements et espace auteur avec onglets Livres, Publications, Lectures et Collections", en: "Profile: author and reader roles, followers, following and an author space with Books, Posts, Reads and Collections tabs" },
      { fr: "Protéger : signalements, blocage, règles de la communauté, conditions de publication et respect des droits d'auteur", en: "Protect: reporting, blocking, community rules, publication terms and respect for authors' rights" },
      { fr: "Protection des mineurs : les contenus signalés 18+ sont masqués lorsque l'année de naissance indiquée correspond à un mineur", en: "Protection of minors: content flagged 18+ is hidden when the stated birth year corresponds to a minor" },
      { fr: "Paramètres : thème, langue, profil privé, comptes bloqués et notifications internes (nouvel abonné, commentaire, réponse, réaction, mention, actualité, récompense)", en: "Settings: theme, language, private profile, blocked accounts and in-app notifications (new follower, comment, reply, reaction, mention, news, reward)" },
    ],
  },
];
