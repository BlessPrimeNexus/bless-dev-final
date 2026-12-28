// Ajoutez ou modifiez une application ici. Aucune autre modification n'est nécessaire.
// Icône : déposez un fichier dans /public/apps/<slug>.png puis renseignez `icon`.
export type L = { fr: string; en: string };
export type Status = "available" | "dev" | "tbd";

// Statut affiché : celui choisi dans le tableau de bord, sinon Disponible si l'application a un lien de téléchargement, sinon En développement.
export function statusOf(p: { url?: string; statusOverride?: Status }): Status {
  return p.statusOverride ?? (p.url ? "available" : "dev");
}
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
  cardImage?: "icon" | "screenshot"; // image de la carte : icône de l'application (défaut : capture)
  screenshots?: { src: string; alt: L }[]; // captures d'écran affichées sur la carte et dans la galerie
  screenshot?: string; // ex. "/apps/shots/nom-1.jpg" : s'affiche automatiquement dans la carte
  hue: number; // teinte du visuel de remplacement
  featured?: boolean;
  statusOverride?: Status;
  hidden?: boolean; // masquée sur le site public
};


const tbd: L = { fr: "À préciser", en: "To be specified" };

export const projects: Project[] = [
  {
    slug: "medi-reminder",
    icon: "/apps/medi-reminder.png",
    name: "Medi Reminder",
    category: { fr: "Application Android · Santé", en: "Android app · Health" },
    tagline: { fr: "Un rappel intelligent pour vos médicaments.", en: "A smart reminder for your medications." },
    version: "0.3.0",
    status: "available",
    featured: true,
    url: "https://medi-reminder-site.vercel.app",
    hue: 160,
    screenshots: [
      { src: "/apps/shots/medi-01-aujourdhui.jpg", alt: { fr: "Aujourd'hui : prises du jour, à prendre ou manquées", en: "Today: doses for the day, to take or missed" } },
      { src: "/apps/shots/medi-02-planning.jpg", alt: { fr: "Planning : programmer les prises jour par jour", en: "Planning: schedule doses day by day" } },
      { src: "/apps/shots/medi-03-historique.jpg", alt: { fr: "Historique : taux de prises, séries et calendrier sur 4 semaines", en: "History: intake rate, streaks and a 4-week calendar" } },
      { src: "/apps/shots/medi-04-profil.jpg", alt: { fr: "Profil : médicaments, assistant, rendez-vous, journal de santé et carte santé", en: "Profile: medications, assistant, appointments, health journal and health card" } },
      { src: "/apps/shots/medi-05-ajouter-medicament.jpg", alt: { fr: "Ajouter un médicament : nom, dosage, forme, moment et heures de prise", en: "Add a medication: name, dosage, form, timing and times" } },
    ],
    description: {
      fr: "Medi Reminder est une application Android gratuite, en français, conçue pour aider à suivre ses traitements au quotidien. Elle fonctionne hors ligne et ne demande aucune création de compte. Elle affiche les prises du jour, permet de les marquer comme prises ou manquées, et garde un historique avec taux de prise et séries. Elle s'adresse aux patients, à leurs proches aidants et à toute personne qui gère plusieurs traitements. Elle ne remplace jamais un avis médical : elle aide à organiser les prises et à garder une trace fiable.",
      en: "Medi Reminder is a free Android app in French, designed to help people follow their treatments day to day. It works offline and requires no account. It shows the day's doses, lets you mark them as taken or missed, and keeps a history with intake rate and streaks. It is made for patients, their caregivers and anyone managing several treatments. It never replaces medical advice: it helps organize doses and keep a reliable record.",
    },
    features: [
      { fr: "Rappels de médicaments avec alarmes, et vérification des alarmes sur votre téléphone", en: "Medication reminders with alarms, and alarm checks on your phone" },
      { fr: "Suivi des prises : pris, manqué, avec le planning de la journée", en: "Dose tracking: taken or missed, with the day's schedule" },
      { fr: "Historique : taux de prise sur 7 jours, séries et calendrier sur 4 semaines", en: "History: intake rate over 7 days, streaks and a 4-week calendar" },
      { fr: "Ajout de médicament : nom, dosage, forme, moment de la prise, quantité et heures", en: "Add a medication: name, dosage, form, timing of intake, quantity and times" },
      { fr: "Alerte de stock à renouveler pour les médicaments épuisés", en: "Low-stock alert for medications that need renewing" },
      { fr: "Notifications aux proches aidants par SMS ou WhatsApp", en: "Caregiver notifications via SMS or WhatsApp" },
      { fr: "Rendez-vous médicaux : rappels la veille et 2 h avant", en: "Medical appointments: reminders the day before and 2 hours before" },
      { fr: "Journal de santé : tension, glycémie, poids, température et pouls", en: "Health journal: blood pressure, glucose, weight, temperature and pulse" },
      { fr: "Ma carte santé : groupe sanguin, allergies et proche aidant", en: "My health card: blood group, allergies and caregiver" },
      { fr: "Rapports pour médecins et pharmaciens", en: "Reports for doctors and pharmacists" },
      { fr: "Assistant Medi (IA) : questions sur vos médicaments et sur l'application", en: "Medi Assistant (AI): questions about your medications and the app" },
    ],
  },
  {
    slug: "devpath",
    icon: "/apps/devpath.png",
    cardImage: "icon",
    name: "DevPath",
    category: { fr: "Éducation · Programmation", en: "Education · Programming" },
    tagline: { fr: "Apprendre la programmation, pas à pas.", en: "Learn programming, step by step." },
    version: "2.0.25 (121)",
    status: "available",
    url: "https://store.syntax-lab.site/s/BPiCfkt",
    hue: 250,
    screenshots: [
      { src: "/apps/shots/devpath-01-accueil.jpg", alt: { fr: "Accueil : reprise du parcours, objectif du jour et défi quotidien", en: "Home: resume your course, daily goal and daily challenge" } },
      { src: "/apps/shots/devpath-02-catalogue.jpg", alt: { fr: "Catalogue : tous les parcours, avec progression et niveaux", en: "Catalogue: all courses, with progress and levels" } },
      { src: "/apps/shots/devpath-03-parcours-flutter.jpg", alt: { fr: "Parcours Flutter & Dart : unités, leçons, exercices et objectifs", en: "Flutter & Dart course: units, lessons, exercises and goals" } },
      { src: "/apps/shots/devpath-04-lecon.jpg", alt: { fr: "Leçon : explication, rappel de la leçon précédente et exercices", en: "Lesson: explanation, recap of the previous lesson and exercises" } },
      { src: "/apps/shots/devpath-05-exercice.jpg", alt: { fr: "Exercice : écrire du code directement dans l'éditeur intégré", en: "Exercise: write code directly in the built-in editor" } },
      { src: "/apps/shots/devpath-06-videos.jpg", alt: { fr: "Cours vidéo : séries en français, lues dans l'application", en: "Video courses: French series, played within the app" } },
      { src: "/apps/shots/devpath-07-succes.jpg", alt: { fr: "Succès : niveau, XP, médailles et certificats", en: "Achievements: level, XP, medals and certificates" } },
      { src: "/apps/shots/devpath-08-profil.jpg", alt: { fr: "Profil : XP, leçons, précision, médailles et parcours en cours", en: "Profile: XP, lessons, accuracy, medals and current course" } },
    ],
    description: {
      fr: "DevPath est une application Android éducative, développée par Mayelia, pour apprendre la programmation de façon progressive et ludique. Elle propose 23 parcours, du fonctionnement d'Internet à la sécurité web, en passant par le HTML, le CSS, JavaScript, Python, les bases de données et le déploiement. Chaque parcours est découpé en unités et leçons, avec des exercices corrigés, des quiz et un éditeur de code intégré. Les leçons sont disponibles hors connexion.",
      en: "DevPath is an educational Android app, developed by Mayelia, to learn programming progressively and playfully. It offers 23 courses, from how the Internet works to web security, including HTML, CSS, JavaScript, Python, databases and deployment. Each course is split into units and lessons, with corrected exercises, quizzes and a built-in code editor. Lessons are available offline.",
    },
    features: [
      { fr: "23 parcours : Internet, algorithmique, HTML, CSS, JavaScript, TypeScript, React, Python, Git, API, bases de données, Docker, Flutter, Kotlin et sécurité web", en: "23 courses: Internet, algorithms, HTML, CSS, JavaScript, TypeScript, React, Python, Git, APIs, databases, Docker, Flutter, Kotlin and web security" },
      { fr: "Leçons, exercices variés et quiz corrigés pour valider chaque notion", en: "Lessons, varied exercises and corrected quizzes to validate each concept" },
      { fr: "Éditeur de code intégré avec aperçu isolé pour le HTML et le CSS", en: "Built-in code editor with an isolated preview for HTML and CSS" },
      { fr: "Progression motivante : XP, niveaux, série de jours et objectif quotidien", en: "Motivating progress: XP, levels, daily streaks and a daily goal" },
      { fr: "Badges, succès et certificats à débloquer au fil de l'apprentissage", en: "Badges, achievements and certificates to unlock as you learn" },
      { fr: "Thème clair, sombre ou automatique suivant le système", en: "Light, dark or automatic theme following the system" },
      { fr: "Leçons disponibles hors connexion", en: "Lessons available offline" },
    ],
  },
  {
    slug: "avelis",
    icon: "/apps/avelis.png",
    cardImage: "icon",
    name: "AVELIS",
    category: { fr: "Réseau social · Créateurs", en: "Social network · Creators" },
    tagline: { fr: "Create. Share. Inspire.", en: "Create. Share. Inspire." },
    version: "1.0.0 (2)",
    status: "tbd",
    hue: 280,
    screenshots: [
      { src: "/apps/shots/avelis-01-accueil-connexion.jpg", alt: { fr: "Connexion : créer un compte avec e-mail, Google ou Facebook", en: "Sign-in: create an account with e-mail, Google or Facebook" } },
      { src: "/apps/shots/avelis-02-fil-accueil.jpg", alt: { fr: "Fil d'accueil : les dernières créations de la communauté", en: "Home feed: the latest creations from the community" } },
      { src: "/apps/shots/avelis-03-pour-toi.jpg", alt: { fr: "Vidéos : le fil « Pour toi » et les créations en mouvement", en: "Videos: the \"For you\" feed and moving creations" } },
      { src: "/apps/shots/avelis-04-profil.jpg", alt: { fr: "Profil : publications, abonnés et grille de publications", en: "Profile: posts, followers and post grid" } },
      { src: "/apps/shots/avelis-05-messages.jpg", alt: { fr: "Messages : discussions, groupes et bots officiels", en: "Messages: chats, groups and official bots" } },
      { src: "/apps/shots/avelis-06-publication.jpg", alt: { fr: "Nouvelle publication : visibilité, images et commentaires", en: "New post: visibility, images and comments" } },
      { src: "/apps/shots/avelis-07-menu.jpg", alt: { fr: "Menu : recherche, découverte, canaux et tableau de bord", en: "Menu: search, discover, channels and dashboard" } },
      { src: "/apps/shots/avelis-08-bot-avelis.jpg", alt: { fr: "Bot officiel AVELIS : commandes et accueil des nouveaux membres", en: "Official AVELIS bot: commands and welcome for new members" } },
    ],
    description: {
      fr: "AVELIS est un réseau social Android pour tous les créateurs, c'est-à-dire tous ceux qui créent quelque chose. Partagez vos publications en plusieurs images, suivez vos créateurs préférés, échangez en commentaires et découvrez de nouvelles créations chaque jour. Chaque publication peut indiquer sa catégorie, sa technique, son logiciel et sa licence.",
      en: "AVELIS is an Android social network for all creators, everyone who makes something. Share your posts as multi-image galleries, follow your favourite creators, discuss in comments and discover new creations every day. Each post can show its category, technique, software and licence.",
    },
    features: [
      { fr: "Publication de 1 à 10 images, avec titre, description, catégorie, technique, logiciel et licence", en: "Publish 1 to 10 images, with title, description, category, technique, software and licence" },
      { fr: "Visibilité au choix : public, abonnés ou privé", en: "Visibility of your choice: public, followers or private" },
      { fr: "Fil d'accueil et exploration par recherche et catégorie", en: "Home feed and exploration by search and category" },
      { fr: "Commentaires avec réponses, J'aime et double-tap pour aimer", en: "Comments with replies, likes and double-tap to like" },
      { fr: "Profil avec statistiques, spécialités, abonnements et grille de publications", en: "Profile with statistics, specialties, follows and a grid of posts" },
      { fr: "Notifications d'activité : abonnements, J'aime, commentaires et messages", en: "Activity notifications: follows, likes, comments and messages" },
      { fr: "Gestion des appareils connectés, avec alerte de nouvel appareil", en: "Connected devices management, with a new-device alert" },
      { fr: "Thèmes clair, sombre ou automatique suivant le système", en: "Light, dark or automatic theme following the system" },
    ],
  },
  {
    slug: "grin",
    icon: "/apps/grin.png",
    name: "Grin",
    category: { fr: "Statuts & humour", en: "Statuses & humour" },
    tagline: { fr: "Des statuts qui font rire, en 2 secondes.", en: "Statuses that make people laugh, in 2 seconds." },
    version: "1.0.0 (1)",
    status: "tbd",
    hue: 95,
    screenshots: [
      { src: "/apps/shots/grin-01-accueil.jpg", alt: { fr: "Accueil : recherche, blague du jour, créer et catégories", en: "Home: search, joke of the day, create and categories" } },
      { src: "/apps/shots/grin-02-modeles-populaires.jpg", alt: { fr: "Modèles populaires : statuts prêts à personnaliser", en: "Popular templates: ready-to-customize statuses" } },
      { src: "/apps/shots/grin-03-modeles-galerie.jpg", alt: { fr: "Galerie de modèles : statuts viraux, blagues et styles variés", en: "Template gallery: viral statuses, jokes and varied styles" } },
      { src: "/apps/shots/grin-04-modeles-liste.jpg", alt: { fr: "Liste des modèles avec recherche et catégories", en: "Template list with search and categories" } },
      { src: "/apps/shots/grin-05-editeur.jpg", alt: { fr: "Éditeur : 63 styles de texte, formes, fonds et photos", en: "Editor: 63 text styles, shapes, backgrounds and photos" } },
      { src: "/apps/shots/grin-06-blagues.jpg", alt: { fr: "Blagues et humour : recherche, favoris, copie et utilisation", en: "Jokes and humour: search, favourites, copy and use" } },
      { src: "/apps/shots/grin-07-parametres.jpg", alt: { fr: "Paramètres : thème, qualité d'export et format PNG", en: "Settings: theme, export quality and PNG format" } },
    ],
    description: {
      fr: "GRIN est le studio des statuts drôles de Mayelia. Il permet de créer et de partager des statuts qui font sourire en quelques secondes : choisissez un modèle populaire ou une blague du jour, personnalisez le texte, les formes, les fonds et les photos, puis exportez votre création. Une bibliothèque de blagues et d'humour, classée par thèmes, vous aide à trouver la bonne réplique au bon moment.",
      en: "GRIN is Mayelia's studio for funny statuses. It lets you create and share statuses that make people smile in seconds: pick a popular template or the joke of the day, customize the text, shapes, backgrounds and photos, then export your creation. A library of jokes and humour, sorted by theme, helps you find the right line at the right moment.",
    },
    features: [
      { fr: "Accueil : recherche, blague du jour et accès rapide à créer, surligné, blagues, photos et animations", en: "Home: search, joke of the day and quick access to create, highlight, jokes, photos and animations" },
      { fr: "Modèles populaires et catégories : statuts viraux, blagues classiques, Toto & école, couple, sport et famille", en: "Popular templates and categories: viral statuses, classic jokes, Toto & school, couples, sport and family" },
      { fr: "Éditeur : 63 styles de texte, formes, fonds et photos, avec aperçu en 1080 × 1920", en: "Editor: 63 text styles, shapes, backgrounds and photos, with a 1080 × 1920 preview" },
      { fr: "Blagues et humour : recherche par thème, favoris, copie et bouton « Utiliser »", en: "Jokes and humour: search by theme, favourites, copy and a « Use » button" },
      { fr: "Export en haute qualité, au format PNG", en: "High-quality export in PNG format" },
      { fr: "Thème clair ou sombre, et stockage de vos créations directement sur l'appareil", en: "Light or dark theme, with your creations stored directly on the device" },
    ],
  },
  {
    slug: "passlock",
    icon: "/apps/passlock.png",
    name: "PASSLOCK",
    category: { fr: "Sécurité · Gestionnaire de mots de passe", en: "Security · Password manager" },
    tagline: { fr: "Votre coffre-fort, protégé.", en: "Your vault, protected." },
    version: "1.4.0",
    status: "tbd",
    hue: 250,
    screenshots: [
      { src: "/apps/shots/passlock-01-accueil.jpg", alt: { fr: "Accueil : état du coffre-fort, statistiques et accès rapide", en: "Home: vault status, statistics and quick access" } },
      { src: "/apps/shots/passlock-02-securite.jpg", alt: { fr: "Sécurité : audit des mots de passe, 2FA et exclusions de surveillance", en: "Security: password audit, 2FA and monitoring exclusions" } },
      { src: "/apps/shots/passlock-03-profil.jpg", alt: { fr: "Profil : biométrie, verrouillage automatique, thème et presse-papiers", en: "Profile: biometrics, auto-lock, theme and clipboard" } },
      { src: "/apps/shots/passlock-04-ajouter.jpg", alt: { fr: "Ajouter au coffre-fort : codes QR, identifiants, notes, cartes, Wi-Fi et codes 2FA", en: "Add to vault: QR codes, credentials, notes, cards, Wi-Fi and 2FA codes" } },
    ],
    description: {
      fr: "PASSLOCK est un gestionnaire de mots de passe de Mayelia, conçu pour garder vos accès protégés et faciles à retrouver. Il regroupe vos identifiants, vos codes à deux facteurs, un coffre pour vos fichiers et un générateur de mots de passe forts. L'audit local signale les mots de passe faibles, réutilisés ou sans 2FA.",
      en: "PASSLOCK is Mayelia's password manager, designed to keep your access protected and easy to find. It brings together your credentials, two-factor codes, a vault for your files and a strong password generator. The local audit flags weak, reused or unprotected passwords without 2FA.",
    },
    features: [
      { fr: "Coffre-fort : identifiants, notes et éléments protégés", en: "Vault: credentials, notes and protected items" },
      { fr: "Authentificateur : codes 2FA intégrés", en: "Authenticator: built-in 2FA codes" },
      { fr: "Coffre de fichiers : photos et documents protégés", en: "File vault: protected photos and documents" },
      { fr: "Verrouillage des applications par code PIN ou empreinte", en: "App locking with PIN or fingerprint" },
      { fr: "Générateur de mots de passe forts", en: "Strong password generator" },
      { fr: "Audit local PASSLOCK Guard : mots de passe faibles, réutilisés et 2FA inactive", en: "Local PASSLOCK Guard audit: weak, reused passwords and inactive 2FA" },
      { fr: "Déverrouillage biométrique, verrouillage automatique et vidage du presse-papiers", en: "Biometric unlock, auto-lock and clipboard clearing" },
      { fr: "Thème clair, sombre ou automatique suivant le système Android", en: "Light, dark or automatic theme following the Android system" },
    ],
  },
  {
    slug: "formexa",
    icon: "/apps/formexa.png",
    name: "Formexa",
    category: { fr: "Productivité · Fichiers", en: "Productivity · Files" },
    tagline: { fr: "Le studio de fichiers.", en: "The file studio." },
    version: "1.0.6 (7)",
    status: "tbd",
    hue: 205,
    screenshots: [
      { src: "/apps/shots/formexa-01-accueil.jpg", alt: { fr: "Accueil : conversions populaires et accès aux outils, 100 % local", en: "Home: popular conversions and tool access, 100% local" } },
      { src: "/apps/shots/formexa-02-outils.jpg", alt: { fr: "Tous les outils : images, PDF, documents, archives, compression et plus", en: "All tools: images, PDF, documents, archives, compression and more" } },
      { src: "/apps/shots/formexa-03-profil.jpg", alt: { fr: "Profil : thème, langue, qualité JPEG, formats et stockage", en: "Profile: theme, language, JPEG quality, formats and storage" } },
    ],
    description: {
      fr: "Formexa est le studio de fichiers de Mayelia. Convertissez, compressez, fusionnez et découpez vos images, PDF, documents et archives, directement sur votre téléphone. Tout se passe en local : aucun fichier n'est envoyé sur Internet.",
      en: "Formexa is Mayelia's file studio. Convert, compress, merge and split your images, PDFs, documents and archives, directly on your phone. Everything happens locally: no file is sent over the Internet.",
    },
    features: [
      { fr: "100 % local : aucun fichier n'est envoyé sur Internet, et les conversions fonctionnent hors ligne", en: "100% local: no file is sent over the Internet, and conversions work offline" },
      { fr: "Images : conversion entre JPG, PNG, BMP, GIF, TIFF et ICO, dont PNG vers JPG et JPG vers PNG", en: "Images: conversion between JPG, PNG, BMP, GIF, TIFF and ICO, including PNG to JPG and JPG to PNG" },
      { fr: "Outils PDF : images vers PDF et ajout de filigrane", en: "PDF tools: images to PDF and watermarking" },
      { fr: "Documents : TXT, MD, HTML, CSV, DOCX, ODT, RTF et PDF", en: "Documents: TXT, MD, HTML, CSV, DOCX, ODT, RTF and PDF" },
      { fr: "Archives : créer et extraire des ZIP, TAR et GZ", en: "Archives: create and extract ZIP, TAR and GZ files" },
      { fr: "Compresseur pour images, ZIP et GZIP", en: "Compressor for images, ZIP and GZIP" },
      { fr: "Conversion par lots : plusieurs fichiers, avec progression et export", en: "Batch conversion: several files, with progress and export" },
      { fr: "Fusion de fichiers texte, découpage et rassemblement, et lecture des métadonnées", en: "Merging text files, splitting and reassembling, and reading metadata" },
      { fr: "Réglages : qualité JPEG par défaut, thème clair, sombre ou automatique, et langue", en: "Settings: default JPEG quality, light, dark or automatic theme, and language" },
      { fr: "Gestion du stockage : espace utilisé, vidage du cache et suppression des fichiers produits", en: "Storage management: space used, cache clearing and deletion of produced files" },
    ],
  },
  {
    slug: "fuzoria",
    icon: "/apps/fuzoria.png",
    name: "Fuzoria",
    category: { fr: "Outils développeur · Mobile", en: "Developer tools · Mobile" },
    tagline: { fr: "Du code à l'app.", en: "From code to app." },
    version: "3.0.1 (4)",
    status: "tbd",
    hue: 15,
    cardImage: "icon",
    screenshots: [
      { src: "/apps/shots/fuzoria-01-accueil.jpg", alt: { fr: "Accueil : déposer un projet ZIP, dépôt Git ou site web, et suivi de la semaine", en: "Home: upload a ZIP project, Git repository or website, and weekly tracking" } },
      { src: "/apps/shots/fuzoria-02-vos-apps.jpg", alt: { fr: "Vos apps : les applications compilées, avec leur version", en: "Your apps: compiled applications, with their version" } },
      { src: "/apps/shots/fuzoria-03-compilations.jpg", alt: { fr: "Compilations : historique des builds, réussis ou en échec", en: "Builds: history of successful or failed compilations" } },
      { src: "/apps/shots/fuzoria-04-outils.jpg", alt: { fr: "Outils : contrôler un projet, comprendre une erreur, monter la version, créer une icône", en: "Tools: check a project, understand an error, bump the version, create an icon" } },
      { src: "/apps/shots/fuzoria-05-nouveau-projet.jpg", alt: { fr: "Nouveau projet : choisir un ZIP, un dépôt Git ou un site web", en: "New project: choose a ZIP, a Git repository or a website" } },
    ],
    description: {
      fr: "Fuzoria est une application Android qui transforme votre projet en application installable. Envoyez un projet Flutter en ZIP, depuis un dépôt Git ou depuis un site web : l'application le transmet à votre serveur et vous renvoie un APK prêt à installer. Elle analyse et répare automatiquement le projet, suit chaque compilation et réunit des outils utiles aux développeurs. Un produit Mayelia.",
      en: "Fuzoria is an Android app that turns your project into an installable application. Send a Flutter project as a ZIP, from a Git repository or from a website: the app passes it to your server and returns a ready-to-install APK. It analyses and automatically repairs the project, tracks every build and gathers useful tools for developers. A Mayelia product.",
    },
    features: [
      { fr: "Envoi d'un projet Flutter en ZIP, depuis un dépôt Git ou un site web", en: "Send a Flutter project as a ZIP, from a Git repository or a website" },
      { fr: "Retour d'un APK prêt à installer, avec suivi de chaque compilation", en: "Returns a ready-to-install APK, with tracking of every build" },
      { fr: "Analyse et réparation automatique du projet avant compilation", en: "Automatic analysis and repair of the project before building" },
      { fr: "Outils : monter la version, créer une icône, JSON vers Dart, tester une API, contrôler un projet", en: "Tools: bump the version, create an icon, JSON to Dart, test an API, check a project" },
      { fr: "Gestion des clés de signature, pour des mises à jour toujours compatibles", en: "Signing key management, so updates remain compatible" },
      { fr: "Compte, crédits, parrainage, notifications et support", en: "Account, credits, referral, notifications and support" },
      { fr: "Connexion au serveur de votre choix, avec mode démonstration sans serveur", en: "Connection to the server of your choice, with a demo mode that works without a server" },
    ],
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
    tagline: { fr: "Explorer, regarder et découvrir.", en: "Explore, watch and discover." },
    version: "1.0.0 (1)",
    status: "tbd",
    hue: 340,
    screenshots: [
      { src: "/apps/shots/kinevo-01-accueil.jpg", alt: { fr: "Accueil : sélection à la une, catégories et top 10 de la semaine", en: "Home: featured picks, categories and weekly top 10" } },
      { src: "/apps/shots/kinevo-02-top10.jpg", alt: { fr: "Top 10 de la semaine et section gratuite", en: "Weekly top 10 and free section" } },
      { src: "/apps/shots/kinevo-03-explorer.jpg", alt: { fr: "Explorer : films, séries, filtres par genre et recherche", en: "Explore: films, series, genre filters and search" } },
      { src: "/apps/shots/kinevo-04-explorer-liste.jpg", alt: { fr: "Explorer : grille de titres avec notes et filtres", en: "Explore: grid of titles with ratings and filters" } },
    ],
    description: {
      fr: "KINEVO est une application de streaming et de découverte, un produit Mayelia. Elle rassemble films, séries, animés et documentaires dans une interface sombre et fluide, avec une sélection à la une, un top 10 de la semaine et une section gratuite. Recherchez un titre ou explorez par genre pour trouver votre prochaine lecture.",
      en: "KINEVO is a streaming and discovery app, a Mayelia product. It gathers films, series, animations and documentaries in a dark, fluid interface, with a featured selection, a weekly top 10 and a free section. Search for a title or browse by genre to find your next watch.",
    },
    features: [
      { fr: "Films, séries, animés et documentaires organisés par catégorie", en: "Films, series, animations and documentaries organized by category" },
      { fr: "Sélection à la une et carrousel de titres mis en avant", en: "Featured selection and a carousel of highlighted titles" },
      { fr: "Top 10 de la semaine avec classement visuel", en: "Weekly top 10 with a visual ranking" },
      { fr: "Section Gratuit et filtres par genre : action, comédie, famille…", en: "Free section and genre filters: action, comedy, family…" },
      { fr: "Recherche de films et séries, avec notes et années de sortie", en: "Search for films and series, with ratings and release years" },
      { fr: "Fiche Découvrir pour chaque titre, favoris et téléchargements", en: "Discover page for each title, bookmarks and downloads" },
      { fr: "Compte utilisateur et profil", en: "User account and profile" },
    ],
  },
  {
    slug: "quotia",
    icon: "/apps/quotia.png",
    name: "Quotia",
    category: { fr: "Citations · Communauté", en: "Quotes · Community" },
    tagline: { fr: "Les mots qui inspirent", en: "Words that inspire" },
    version: "3.2.0",
    status: "tbd",
    hue: 45,
    screenshots: [
      { src: "/apps/shots/quotia-01-accueil.jpg", alt: { fr: "Accueil : citation du jour, catégories et accès à la découverte et aux quiz", en: "Home: quote of the day, categories and access to discovery and quizzes" } },
      { src: "/apps/shots/quotia-02-fil.jpg", alt: { fr: "Fil d'actualité : citations publiées par la communauté, avec likes et partage", en: "Feed: quotes shared by the community, with likes and sharing" } },
      { src: "/apps/shots/quotia-03-explorer.jpg", alt: { fr: "Explorer : catégories par émotion et recherche par personnage ou manga", en: "Explore: categories by emotion and search by character or manga" } },
      { src: "/apps/shots/quotia-04-citations.jpg", alt: { fr: "Citations : liste avec filtres, recherche et tri par popularité", en: "Quotes: list with filters, search and sorting by popularity" } },
      { src: "/apps/shots/quotia-05-parametres.jpg", alt: { fr: "Paramètres : profil, mode d'affichage, noir pur et taille du texte", en: "Settings: profile, display mode, pure black and text size" } },
      { src: "/apps/shots/quotia-06-themes.jpg", alt: { fr: "Thèmes : Classique, Sung Jin-woo, Naruto, Roronoa Zoro et d'autres", en: "Themes: Classic, Sung Jin-woo, Naruto, Roronoa Zoro and more" } },
    ],
    description: {
      fr: "Quotia rassemble plus de 1 000 citations du monde entier : anime, films, philosophie, littérature, sport, proverbes. Lisez, partagez et publiez les vôtres avec la communauté. L'accueil propose une citation du jour, le fil d'actualité met en avant les publications de la communauté, et l'explorateur classe les citations par émotion : motivation, courage, amour, sagesse, détermination et bien d'autres.",
      en: "Quotia gathers over 1,000 quotes from around the world: anime, films, philosophy, literature, sport, proverbs. Read, share and publish your own with the community. The home screen offers a quote of the day, the feed highlights community posts, and the explorer sorts quotes by emotion: motivation, courage, love, wisdom, determination and many more.",
    },
    features: [
      { fr: "Plus de 1 000 citations : anime, films, philosophie, littérature, sport et proverbes", en: "Over 1,000 quotes: anime, films, philosophy, literature, sport and proverbs" },
      { fr: "Citation du jour sur l'accueil, avec partage et favoris", en: "Quote of the day on the home screen, with sharing and favourites" },
      { fr: "Fil d'actualité avec les onglets Pour toi, Abonnements et Populaires", en: "Feed with For you, Following and Popular tabs" },
      { fr: "Catégories par émotion : motivation, courage, amour, amitié, sagesse, détermination…", en: "Categories by emotion: motivation, courage, love, friendship, wisdom, determination…" },
      { fr: "Filtres Anime & Manga, Films & Séries, Philosophie, Littérature et recherche", en: "Filters for Anime & Manga, Films & Series, Philosophy, Literature and search" },
      { fr: "Quiz et découverte, avec favoris et partage", en: "Quizzes and discovery, with favourites and sharing" },
      { fr: "Thèmes de couleurs, mode clair ou sombre, noir pur (AMOLED) et taille du texte", en: "Colour themes, light or dark mode, pure black (AMOLED) and text size" },
      { fr: "Profil avec abonnés, abonnements et publications", en: "Profile with followers, following and posts" },
    ],
  },
];
