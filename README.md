# Bless Dev — Portfolio
Next.js (App Router) · React · TypeScript · Tailwind CSS · Framer Motion · Lucide.

## Démarrer
```
npm install
npm run dev
npm run typecheck && npm run build
```
## Modifier le contenu
- `src/data/site.ts` : identité, contacts, réseaux, URL du site.
- `src/data/projects.ts` : ajouter/modifier une application (une entrée = une carte + une page `/projets/<slug>`).
- `src/data/i18n.ts` : textes FR/EN.
- Photo : déposez `public/images/portrait.jpg` (détectée automatiquement).
- Icônes d'apps : `public/apps/<slug>.png`, puis renseigner `icon` dans `projects.ts`.
- Logo : remplacer le composant `Logo` dans `src/components/ui.tsx`.
## Déploiement
Vercel détecte Next.js automatiquement (aucune variable d'environnement requise).

## Avis des visiteurs (Neon)
Variable d'environnement requise sur Vercel : `DATABASE_URL` (chaîne de connexion Neon).
Les avis sont enregistrés avec `approved = false` : pour les publier, exécute
`UPDATE comments SET approved = TRUE WHERE id = <id>;` dans la console Neon.
