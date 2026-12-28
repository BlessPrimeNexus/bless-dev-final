// Vos sites, pour le comptage des visiteurs du tableau de bord.
// Ajouter un site : une ligne avec ses adresses (« hosts »), puis le script m.js sur le site.
export type TrackedSite = { id: string; name: string; hosts: string[] };

export const trackedSites: TrackedSite[] = [
  { id: "portfolio", name: "Portfolio", hosts: ["blessdev.xiven.online", "bless-dev-final.vercel.app"] },
  { id: "avelis", name: "Avelis", hosts: ["avelisapp.xyz", "www.avelisapp.xyz", "avelis-web.vercel.app"] },
  { id: "quizekai", name: "QuizeKai", hosts: ["quizekai.vercel.app"] },
  { id: "techpulse", name: "TechPulse", hosts: ["techpulse-rouge.vercel.app"] },
  { id: "mayelia", name: "Mayelia", hosts: ["mayelia-site.vercel.app"] },
  { id: "litora", name: "Litora", hosts: ["litora-react-site.vercel.app"] },
  { id: "medi-reminder", name: "Medi Reminder", hosts: ["medi-reminder-site.vercel.app"] },
];
