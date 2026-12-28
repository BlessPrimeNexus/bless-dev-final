<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
  <img src="assets/hero-light.svg" width="100%" alt="Bless Dev : je conçois des produits numériques qui transforment vos idées en solutions concrètes. Blessing Lusakumunu, fondateur de MAYELIA TECHNOLOGIES.">
</picture>

<a href="https://blessdev.xiven.online"><img src="assets/btn-site.svg" width="48%" alt="Voir le site"></a>
<a href="https://wa.me/243802506198"><img src="assets/btn-whatsapp.svg" width="48%" alt="WhatsApp"></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/apps-dark.svg">
  <img src="assets/apps-light.svg" width="100%" alt="Les applications Mayelia : Medi Reminder, DevPath, AVELIS, Grin, PASSLOCK, Formexa, Fuzoria, APIHUB, KINEVO, Quotia">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/site-dark.svg">
  <img src="assets/site-light.svg" width="100%" alt="Ce que fait le site : avis en carrousel, tableau de bord privé, français et anglais, thème clair et sombre">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg">
  <img src="assets/stack-light.svg" width="100%" alt="La stack : Next.js, React, TypeScript, Tailwind CSS, Framer Motion et plus">
</picture>

</div>

## Le portfolio

| Section | Contenu |
|---|---|
| **Accueil** | Présentation, chiffres clés et photo |
| **À propos** | Parcours, philosophie, Bless Dev · Bless Prime Nexus · MAYELIA |
| **Compétences** | Technologies utilisées au quotidien |
| **Projets** | Galerie des applications, avec une page détaillée pour chacune |
| **Mayelia et services** | L'entreprise, ses domaines et ses offres |
| **Avis** | Carrousel des avis, publiés après validation |
| **Contact** | Formulaire, e-mail, WhatsApp et réseaux sociaux |

Un **tableau de bord privé** permet de gérer les messages, les avis, les applications, les textes et les
contacts, et de suivre les visiteurs par jour, semaine et mois.

**Vie privée :** sur le portfolio, les visites ne sont comptées qu'avec l'accord du visiteur. Aucune
adresse IP ni identifiant n'est enregistré, seulement des totaux par jour.

<details>
<summary><b>Démarrer en local</b></summary>

Node.js 20 ou plus récent.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # avant de mettre en ligne
npm run build
```

</details>

<details>
<summary><b>Mettre en ligne sur Vercel</b></summary>

1. Importez le dépôt dans Vercel (Next.js est détecté automatiquement).
2. Ajoutez les variables d'environnement `DATABASE_URL` (base Neon Postgres) et `ADMIN_PASSWORD`
   (tableau de bord). Leurs valeurs ne vont jamais dans le dépôt.
3. Créez la table des avis dans la console Neon :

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

4. Chaque commit sur `main` redéploie le site.

</details>

<details>
<summary><b>Modifier le contenu</b></summary>

Le plus simple est le tableau de bord. Ce que vous y enregistrez **remplace** les fichiers ci-dessous,
qui restent le contenu de départ.

| Pour modifier… | Fichier |
|---|---|
| Nom, e-mail, WhatsApp, réseaux | `src/data/site.ts` |
| Les applications | `src/data/projects.ts` |
| Les textes en français et en anglais | `src/data/i18n.ts` |
| Les technologies affichées | `src/data/techLogos.ts` |
| Les sites dont on compte les visiteurs | `src/data/sites.ts` |
| La photo et les images | `public/images`, `public/apps` |

</details>

<details>
<summary><b>Compter les visiteurs d'un autre site</b></summary>

Ajoutez son adresse dans `src/data/sites.ts`, puis cette ligne sur le site :

```html
<script defer src="https://blessdev.xiven.online/m.js"></script>
```

Le script n'utilise ni cookie ni identifiant : le navigateur retient seulement la date de la dernière
visite comptée. Ouvrez un site avec `?moi=1` à la fin de son adresse pour ne pas compter votre appareil.

</details>

## Droits d'auteur

© 2026 **Blessing Lusakumunu (Bless Dev)**, tous droits réservés. Le code, le design, les textes, les
visuels et les noms Bless Dev, Bless Prime Nexus et MAYELIA TECHNOLOGIES ne peuvent pas être réutilisés
sans autorisation écrite. Voir [LICENSE.md](LICENSE.md) et [NOTICE.md](NOTICE.md).

**Contact :** [e-mail](mailto:blessinglusakumunu1@gmail.com) · [Chaîne WhatsApp](https://whatsapp.com/channel/0029Vb78ycrInlqYocbYLX0P) ·
[Instagram](https://www.instagram.com/justmeblessingdev11) · [Facebook](https://www.facebook.com/justmeblessingdev11) ·
[Telegram](https://t.me/justmeblessingdev) · [YouTube](https://www.youtube.com/@mayela_technologies)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/footer-dark.svg">
  <img src="assets/footer-light.svg" width="100%" alt="Made in DR Congo. Built for the world.">
</picture>
