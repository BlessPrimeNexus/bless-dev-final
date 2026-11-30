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

const soon: L = {
  fr: "Présentation détaillée à venir.",
  en: "Detailed presentation coming soon.",
};
const tbd: L = { fr: "À préciser", en: "To be specified" };

export const projects: Project[] = [
  {
    slug: "medi-reminder", icon: "/apps/medi-reminder.png",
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
  { slug: "mayelia-kodex", icon: "/apps/mayelia-kodex.png", name: "Mayelia Kodex", category: tbd, status: "tbd", hue: 28, description: soon },
  { slug: "grin", icon: "/apps/grin.png", name: "Grin", category: tbd, status: "tbd", hue: 95, description: soon },
  { slug: "passlock", icon: "/apps/passlock.png", name: "PASSLOCK", category: tbd, status: "tbd", hue: 250, description: soon },
  { slug: "formexa", icon: "/apps/formexa.png", name: "Formexa", category: tbd, status: "tbd", hue: 205, description: soon },
  { slug: "nexobless-forge", icon: "/apps/nexobless-forge.png", name: "NEXOBLESS FORGE", category: tbd, status: "tbd", hue: 15, description: soon },
  { slug: "apihub", icon: "/apps/apihub.png", name: "APIHUB", category: tbd, status: "tbd", hue: 275, description: soon },
  { slug: "kinevo", icon: "/apps/kinevo.png", name: "KINEVO", category: tbd, status: "tbd", hue: 340, description: soon },
  { slug: "quotia", icon: "/apps/quotia.png", name: "Quotia", category: tbd, status: "tbd", hue: 45, description: soon },
  { slug: "litora", icon: "/apps/litora.png", name: "LITORA", category: tbd, status: "tbd", hue: 185, description: soon },
];
