# 3G DIGITAL SOLUTIONS — Site web & facturation

Site institutionnel bilingue (FR/EN) et module privé de facturation.

## Stack

| Couche | Technologie |
|--------|-------------|
| Monorepo | pnpm + Turborepo |
| Frontend | Next.js 15, React, TypeScript, Tailwind CSS 4, next-intl |
| Backend | AdonisJS 7, Lucid, Vine |
| Base | MySQL (prod) · SQLite (dev local) |
| Hébergement | Render |

## Structure

```
apps/
  web/   # Vitrine + /facturation
  api/   # API REST authentifiée
```

## Démarrage local

Prérequis : Node.js ≥ 20, pnpm 9.

```bash
pnpm install

# API (SQLite local)
cd apps/api && unset DB_CONNECTION && node ace migration:run && node ace db:seed && cd ../..

pnpm --filter @3gds/api dev
pnpm --filter @3gds/web dev
```

- Site : http://localhost:3000/fr
- API : http://localhost:3333/api/v1/health
- Facturation : http://localhost:3000/fr/facturation

Compte admin (seed) :

- Email : `admin@3gdigitalsolutions.com`
- Mot de passe : `ChangeMe123!`

## Identité

- Couleurs : `#0F172A` · `#2563EB` · `#60A5FA` · `#FFFFFF`
- Fonts : Poppins (titres) · Inter (texte)
- Inspiration UX : neutron.photoncorporation.business (sans copie propriétaire)

## Scripts

```bash
pnpm dev          # turbo
pnpm build
pnpm --filter @3gds/api exec node ace migration:run
pnpm --filter @3gds/api exec node ace db:seed
```
