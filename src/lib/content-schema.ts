// Forme du contenu modifiable + vérification. Utilisé à la lecture (site) et à l'écriture (tableau de bord).
import { dict, type Dict } from "@/data/i18n";
import { projects as fileProjects, type L, type Project, type Status } from "@/data/projects";
import { site as fileSite } from "@/data/site";

export type SiteInfo = typeof fileSite & { whatsappDisplay: string; portrait: string; portrait2: string };
export type TextOverrides = { fr: Record<string, string>; en: Record<string, string> };
/** Produit numérique mis en vente. Tout est saisi dans le tableau de bord. */
export type Product = { id: string; name: string; type?: L; description?: L; price?: string; image?: string; url?: string; hidden?: boolean };
export type Shop = { visible: boolean; items: Product[] };
export type Content = { projects: Project[]; site: SiteInfo; shop: Shop; dict: { fr: Dict; en: Dict } };
export type ContentKey = "projects" | "site" | "texts" | "products";

export const defaultSite: SiteInfo = { ...fileSite, whatsappDisplay: "+243 802 506 198", portrait: "/images/portrait.jpg", portrait2: "/images/portrait-2.jpg" };
export const defaultProjects: Project[] = fileProjects;
export const defaultShop: Shop = { visible: true, items: [] };

export class Invalid extends Error {}

const obj = (v: unknown): Record<string, unknown> => (typeof v === "object" && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : {});
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const req = (v: unknown, max: number, label: string) => {
  const s = str(v, max);
  if (!s) throw new Invalid(`${label} : champ obligatoire.`);
  return s;
};
const loc = (v: unknown, max: number): L => ({ fr: str(obj(v).fr, max), en: str(obj(v).en, max) });
// Le français est obligatoire ; l'anglais reprend le français s'il est vide.
const reqLoc = (v: unknown, max: number, label: string): L => {
  const l = loc(v, max);
  if (!l.fr) throw new Invalid(`${label} (français) : champ obligatoire.`);
  return { fr: l.fr, en: l.en || l.fr };
};
const optLoc = (v: unknown, max: number): L | undefined => {
  const l = loc(v, max);
  return l.fr || l.en ? { fr: l.fr || l.en, en: l.en || l.fr } : undefined;
};

export function httpUrl(v: unknown, label: string): string | undefined {
  const s = str(v, 500);
  if (!s) return undefined;
  try {
    const u = new URL(s);
    if (u.protocol !== "https:" && u.protocol !== "http:") throw new Error();
  } catch {
    throw new Invalid(`${label} : adresse invalide (elle doit commencer par https://).`);
  }
  return s;
}

const IMG = /^\/(?:apps|images)\/[A-Za-z0-9_\-./]+$|^\/api\/media\/[a-f0-9]{32}$/;
export function imageSrc(v: unknown): string | undefined {
  const s = str(v, 300);
  return s && IMG.test(s) && !s.includes("..") ? s : undefined;
}

export function slugify(name: string) {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}

function project(v: unknown, i: number): Project {
  const p = obj(v);
  const name = req(p.name, 60, `Application ${i + 1}, nom`);
  const slug = str(p.slug, 60);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Invalid(`${name} : adresse de page invalide (lettres minuscules, chiffres et tirets).`);
  const override = (["available", "dev", "tbd"] as const).find((s) => s === p.statusOverride) as Status | undefined;
  const url = httpUrl(p.url, `${name}, lien`);
  const features = (Array.isArray(p.features) ? p.features : []).slice(0, 40).map((f) => optLoc(f, 400)).filter((f): f is L => !!f);
  const screenshots = (Array.isArray(p.screenshots) ? p.screenshots : []).slice(0, 24).flatMap((s) => {
    const src = imageSrc(obj(s).src);
    return src ? [{ src, alt: optLoc(obj(s).alt, 200) ?? { fr: name, en: name } }] : [];
  });
  const hue = Number(p.hue);
  return {
    slug,
    name,
    category: reqLoc(p.category, 80, `${name}, catégorie`),
    status: override ?? (url ? "available" : "tbd"),
    statusOverride: override,
    description: reqLoc(p.description, 3000, `${name}, description`),
    features: features.length ? features : undefined,
    url,
    icon: imageSrc(p.icon),
    tagline: optLoc(p.tagline, 160),
    version: str(p.version, 30) || undefined,
    cardImage: p.cardImage === "icon" ? "icon" : undefined,
    screenshots: screenshots.length ? screenshots : undefined,
    screenshot: imageSrc(p.screenshot),
    hue: Number.isFinite(hue) ? Math.min(359, Math.max(0, Math.round(hue))) : 250,
    featured: p.featured === true ? true : undefined,
    hidden: p.hidden === true ? true : undefined,
  };
}

export function parseProjects(v: unknown): Project[] {
  if (!Array.isArray(v)) throw new Invalid("Liste d'applications invalide.");
  if (v.length > 60) throw new Invalid("60 applications au maximum.");
  const list = v.map(project);
  const seen = new Set<string>();
  for (const p of list) {
    if (seen.has(p.slug)) throw new Invalid(`Deux applications ont la même adresse de page : « ${p.slug} ».`);
    seen.add(p.slug);
  }
  return list;
}

export function parseSite(v: unknown): SiteInfo {
  const s = obj(v);
  const social = obj(s.social);
  const email = req(s.email, 120, "E-mail");
  if (!/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(email)) throw new Invalid("E-mail : adresse invalide.");
  const display = req(s.whatsappDisplay, 30, "Numéro WhatsApp");
  const digits = display.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) throw new Invalid("Numéro WhatsApp : écrivez-le avec l'indicatif, par exemple +243…");
  const link = (val: unknown, label: string) => {
    const u = httpUrl(val, label);
    if (!u) throw new Invalid(`${label} : champ obligatoire.`);
    return u;
  };
  return {
    ...defaultSite,
    name: req(s.name, 40, "Nom affiché"),
    owner: req(s.owner, 80, "Nom complet"),
    entrepreneurial: req(s.entrepreneurial, 60, "Identité entrepreneuriale"),
    company: req(s.company, 60, "Entreprise"),
    signature: req(s.signature, 90, "Signature"),
    email,
    whatsapp: `https://wa.me/${digits}`,
    whatsappDisplay: display,
    whatsappChannelUrl: link(s.whatsappChannelUrl, "Chaîne WhatsApp"),
    social: {
      instagram: link(social.instagram, "Instagram"),
      facebook: link(social.facebook, "Facebook"),
      telegram: link(social.telegram, "Telegram"),
      youtube: link(social.youtube, "YouTube"),
    },
    portrait: imageSrc(s.portrait) ?? defaultSite.portrait,
    portrait2: imageSrc(s.portrait2) ?? defaultSite.portrait2,
  };
}

export function parseShop(v: unknown): Shop {
  const s = obj(v);
  if (!Array.isArray(s.items)) throw new Invalid("Liste de produits invalide.");
  if (s.items.length > 60) throw new Invalid("60 produits au maximum.");
  const seen = new Set<string>();
  const items = s.items.map((raw, i): Product => {
    const p = obj(raw);
    const name = req(p.name, 80, `Produit ${i + 1}, nom`);
    const id = str(p.id, 40);
    if (!/^[a-z0-9]{6,40}$/.test(id) || seen.has(id)) throw new Invalid(`${name} : identifiant invalide.`);
    seen.add(id);
    return {
      id,
      name,
      type: optLoc(p.type, 40),
      description: optLoc(p.description, 1000),
      price: str(p.price, 40) || undefined,
      image: imageSrc(p.image),
      url: httpUrl(p.url, `${name}, lien d'achat`),
      hidden: p.hidden === true ? true : undefined,
    };
  });
  return { visible: s.visible !== false, items };
}

/** Tous les textes modifiables d'un dictionnaire, sous la forme « section.champ » → texte. */
export function flatten(node: unknown, prefix = "", out: Record<string, string> = {}) {
  if (typeof node === "string") {
    // « values.0.k » désigne une icône : ce n'est pas un texte à modifier.
    if (!/^values\.\d+\.k$/.test(prefix)) out[prefix] = node;
  } else if (typeof node === "object" && node !== null) {
    for (const [k, v] of Object.entries(node)) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  }
  return out;
}

export function applyTexts(base: Dict, overrides: Record<string, string>): Dict {
  const copy = structuredClone(base);
  const known = flatten(base);
  for (const [path, value] of Object.entries(overrides)) {
    if (!Object.hasOwn(known, path)) continue;
    const keys = path.split(".");
    let node = copy as unknown as Record<string, unknown>;
    for (const k of keys.slice(0, -1)) node = node[k] as Record<string, unknown>;
    node[keys[keys.length - 1]] = value;
  }
  return copy;
}

export function parseTexts(v: unknown): TextOverrides {
  const out: TextOverrides = { fr: {}, en: {} };
  for (const lang of ["fr", "en"] as const) {
    const base = flatten(dict[lang]);
    for (const [path, value] of Object.entries(obj(obj(v)[lang]))) {
      if (!Object.hasOwn(base, path) || typeof value !== "string") continue;
      const text = value.slice(0, 2000);
      // Un champ vidé ou identique à l'original n'est pas enregistré : le texte d'origine s'applique.
      if (text.trim() && text !== base[path]) out[lang][path] = text;
    }
  }
  return out;
}

export const parsers = { projects: parseProjects, site: parseSite, texts: parseTexts, products: parseShop };

/** Contenu final : ce qui est enregistré dans la base, sinon les fichiers du site. */
export function build(stored: Partial<Record<ContentKey, unknown>>): Content {
  const safe = <T,>(key: ContentKey, parse: (v: unknown) => T, fallback: T): T => {
    if (stored[key] === undefined) return fallback;
    try {
      return parse(stored[key]);
    } catch (e) {
      console.error(`Contenu « ${key} » illisible, fichiers du site utilisés`, e);
      return fallback;
    }
  };
  const texts = safe("texts", parseTexts, { fr: {}, en: {} });
  return {
    projects: safe("projects", parseProjects, defaultProjects),
    site: safe("site", parseSite, defaultSite),
    shop: safe("products", parseShop, defaultShop),
    dict: { fr: applyTexts(dict.fr, texts.fr), en: applyTexts(dict.en, texts.en) },
  };
}
