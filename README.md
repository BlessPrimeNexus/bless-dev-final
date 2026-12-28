<div align="center">

<img src="assets/header.svg" alt="Bless Dev — Software Engineer, Founder & Digital Creator" width="100%" />

**INTELLIGENCE • INNOVATION • ENGINEERING**

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Neon](https://img.shields.io/badge/Neon-Postgres-00E599?logo=postgresql&logoColor=black)](https://neon.tech)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?logo=vercel&logoColor=white)](https://vercel.com)

### [🌐 Voir le site en ligne](https://blessdev.xiven.online) · [📱 Medi Reminder](https://medi-reminder-site.vercel.app)

<img src="assets/stats.svg" alt="10 applications créées · MAYELIA TECHNOLOGIES · RD Congo vers le monde entier" width="100%" />

</div>

---

## ✨ Aperçu

Un portfolio à l'identité forte : fond quadrillé, typographie serif en italique, animations
fluides au défilement et une galerie de produits qui défile horizontalement.

- 🎨 **Design sur mesure** : cartes, boutons et sections pensés pour un rendu premium.
- 🌗 **Thème clair / sombre** automatique, avec choix mémorisé.
- 🇫🇷 🇬🇧 **Français et anglais** : toutes les sections sont traduites.
- 📱 **Responsive** : version mobile construite pour le téléphone, pas une simple version réduite.
- ♿ **Accessible** : navigation au clavier, libellés ARIA, réduction des animations respectée.
- 🔍 **SEO** : métadonnées, Open Graph, Twitter Cards, sitemap, robots.txt et données structurées.
- 💬 **Avis des visiteurs** : enregistrés dans une base Neon Postgres, validés avant publication.

---

## 🧭 Sections

| Section | Contenu |
|---|---|
| **Accueil** | Présentation, statistiques, photo avec animation de défilement |
| **À propos** | Parcours, philosophie, identité (Bless Dev · Bless Prime Nexus · MAYELIA) |
| **Compétences** | Technologies utilisées au quotidien, défilement de logos officiels |
| **Projets** | Galerie horizontale des applications, avec pages de détail et captures d'écran |
| **Mayelia** | Présentation de MAYELIA TECHNOLOGIES et de ses domaines |
| **Services** | Sites web, applications Android, logiciels, plateformes, intégrations d'API |
| **Avis** | Témoignages de visiteurs, avec formulaire et validation |
| **Contact** | Formulaire, email, WhatsApp, chaîne WhatsApp et réseaux sociaux |

---

## 🧱 Stack technique

<div align="center">
<img src="assets/tech.svg" alt="Technologies utilisées" width="100%" />
</div>

| Domaine | Technologies |
|---|---|
| Framework | **Next.js 15** (App Router), **React 19**, **TypeScript** |
| Interface | **Tailwind CSS**, **Framer Motion**, **Lucide** |
| Données | Fichiers TypeScript typés (`src/data`), **Neon Postgres** pour les avis |
| Déploiement | **Vercel** (build automatique à chaque mise à jour du dépôt) |
| Polices | **Plus Jakarta Sans** et **Instrument Serif** (Google Fonts, optimisées par Next.js) |

---

## 📁 Structure du projet

```
bless-dev-final/
├── public/
│   ├── images/portrait.jpg      # Photo de profil
│   ├── apps/                    # Icônes des applications
│   │   └── shots/               # Captures d'écran des applications
│   └── og.jpg                   # Image de partage (1200 × 630)
├── src/
│   ├── app/                     # Pages, métadonnées, sitemap, robots, API
│   │   ├── api/comments/        # API des avis (Neon)
│   │   └── projets/[slug]/      # Pages de détail des projets
│   ├── components/             # Sections et composants réutilisables
│   └── data/
│       ├── site.ts              # Identité, contacts, réseaux, URL du site
│       ├── projects.ts          # Applications, captures, descriptions, fonctionnalités
│       ├── i18n.ts              # Textes français / anglais
│       └── techLogos.ts         # Logos des technologies
└── README.md
```

---

## 🚀 Démarrage local

**Prérequis :** Node.js 20 ou plus récent.

```bash
npm install
npm run dev          # Serveur de développement sur http://localhost:3000
```

Vérifications avant mise en ligne :

```bash
npm run typecheck    # Vérification TypeScript
npm run build        # Build de production
npm run start        # Lancer la version de production en local
```

---

## 🔐 Tableau de bord

À l'adresse `/admin`, installable sur l'écran d'accueil du téléphone :

- **Accueil** : visites, pages vues, provenance, appareils, clics, choses à traiter, activité récente.
- **Messages** : ceux du formulaire de contact (lu, archivé, réponse par e-mail ou WhatsApp).
- **Avis** : publier, masquer, supprimer, répondre.
- **Applications** : ajouter, modifier, dupliquer, masquer, ordonner, avec aperçu de la carte.
- **Textes** (français et anglais), **contacts et photo**, **historique** (restauration), **sauvegarde**.

**Mesure d'audience :** seulement pour les visiteurs qui acceptent la bannière, en totaux par jour, sans
adresse IP ni identifiant (table `portfolio_stats`).

**Activation :** sur Vercel, ajoutez la variable d'environnement `ADMIN_PASSWORD` (10 caractères
minimum, longue et unique), puis redéployez. Sans elle, le tableau de bord reste fermé. Ne l'écrivez
jamais dans le dépôt. La changer déconnecte toutes les sessions.

**Contenu :** ce que vous enregistrez est stocké dans Neon (`portfolio_content`, `portfolio_media`, `portfolio_history`) et
**remplace** les fichiers de `src/data`. Ces fichiers servent de secours : une partie jamais modifiée dans
le tableau de bord, ou la base indisponible, affiche leur contenu.

---

## ✏️ Modifier le contenu

Le plus simple est le tableau de bord ci-dessus. Les fichiers suivants restent le contenu de départ :
une fois les applications, les textes ou les contacts enregistrés dans le tableau de bord, leurs
modifications ne sont plus reprises pour cette partie.

| Pour modifier… | Fichier |
|---|---|
| Nom, email, numéro WhatsApp, chaîne, réseaux sociaux | `src/data/site.ts` |
| Une application (texte, captures, fonctionnalités, statut) | `src/data/projects.ts` |
| Les textes en français et en anglais | `src/data/i18n.ts` |
| Les technologies affichées | `src/data/techLogos.ts` |
| La photo de profil | `public/images/portrait.jpg` |
| Les icônes d'applications | `public/apps/<slug>.png` |
| Les captures d'écran d'une application | `public/apps/shots/` puis `screenshots` dans `projects.ts` |

**Ajouter une application :** créez une entrée dans `projects.ts` avec un `slug`, puis déposez
l'icône dans `public/apps/`. La page de détail est générée automatiquement à l'adresse `/projets/<slug>`.

**Statut d'une application :** le badge se calcule automatiquement.
Une application avec un `url` affiche **Disponible**, sans `url` elle affiche **En développement**.

---

## 💬 Avis des visiteurs

Les avis sont stockés dans une base **Neon Postgres** et **n'apparaissent qu'après votre validation**. Chaque visiteur est limité à 3 envois par heure.
Un champ piège invisible bloque les robots, et les champs sont contrôlés côté serveur.

**Configuration (une seule fois) :**

1. Créez un projet sur [neon.tech](https://neon.tech) et récupérez la chaîne de connexion.
2. Sur Vercel, ajoutez la variable d'environnement `DATABASE_URL` au projet.
3. Créez la table dans la console Neon :

```sql
CREATE TABLE IF NOT EXISTS comments (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 2 AND 60),
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 5 AND 600),
  rating SMALLINT CHECK (rating BETWEEN 1 AND 5),
  approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

**Valider un avis :** dans le tableau de bord (`/admin`), ou dans la console Neon (SQL Editor) :

```sql
SELECT id, name, message, rating FROM comments WHERE approved = FALSE ORDER BY created_at DESC;
UPDATE comments SET approved = TRUE WHERE id = <numéro>;
```

**Supprimer un avis indésirable :**

```sql
DELETE FROM comments WHERE id = <numéro>;
```

## 🌍 Déploiement

Le projet est prévu pour **Vercel** :

1. Importez le dépôt GitHub dans Vercel.
2. Vercel détecte Next.js automatiquement : aucune configuration de build n'est nécessaire.
3. Ajoutez `DATABASE_URL` dans les variables d'environnement pour les avis.
4. Chaque commit sur la branche `main` déclenche un nouveau déploiement.

**Domaine personnalisé :** ajoutez le domaine dans les paramètres Vercel, puis créez le
CNAME et l'enregistrement TXT de vérification chez votre fournisseur DNS.
Mettez à jour `url` dans `src/data/site.ts` avec l'adresse finale.

---

## 🔎 Référencement

- Métadonnées complètes et canoniques dans `src/app/layout.tsx`
- Open Graph et Twitter Cards avec image de partage dédiée (`public/og.jpg`)
- Données structurées `Person`, `Organization` et `WebSite`
- `sitemap.xml` et `robots.txt` générés automatiquement
- Balise de vérification Google Search Console

---

## ⚖️ Droits d'auteur et licence

© 2026 **Blessing Lusakumunu (Bless Dev)** — **Tous droits réservés.**
Ce dépôt est une œuvre originale. Toute copie, reproduction, modification ou réutilisation
du code, du design, des textes, des visuels ou des noms (Bless Dev, Bless Prime Nexus,
MAYELIA TECHNOLOGIES, Mayelia) est interdite sans autorisation écrite préalable.

➡️ Voir [LICENSE.md](LICENSE.md) et [NOTICE.md](NOTICE.md). Demande d'autorisation : blessinglusakumunu1@gmail.com

---

## 🤝 Auteur

<table>
<tr>
<td align="center" width="100%">

**Blessing Lusakumunu — « Bless Dev »**
Founder, CEO & Chief Software Engineer

**Bless Prime Nexus** · **MAYELIA TECHNOLOGIES**

📧 blessinglusakumunu1@gmail.com
💬 [WhatsApp](https://wa.me/243802506198) · [Chaîne WhatsApp](https://whatsapp.com/channel/0029Vb78ycrInlqYocbYLX0P)
📸 [Instagram](https://www.instagram.com/justmeblessingdev11) · [Facebook](https://www.facebook.com/justmeblessingdev11) · [Telegram](https://t.me/justmeblessingdev) · [YouTube](https://www.youtube.com/@mayela_technologies)

</td>
</tr>
</table>

---

<div align="center">

<img src="assets/footer.svg" alt="MADE IN DR CONGO. BUILT FOR THE WORLD." width="100%" />

</div>
