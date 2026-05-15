# Essingan Flow Manager

Micro-module de dashboard Next.js App Router pour visualiser et piloter des flux de données Essingan en temps réel.

## Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- Aucune librairie UI externe

## Fonctionnalités

- 10 flux mockés avec ID, nom, statut, priorité et date.
- Recherche par nom en temps réel.
- Compteurs dynamiques selon le filtre actif.
- Cartes interactives avec bascule immédiate Active/Inactive.

## Architecture

- `src/data/streams.json` contient les données mockées.
- `src/services/api.ts` centralise l'accès aux données.
- `src/hooks/useDataStreams.ts` porte le state, le filtre et le toggle.
- `src/components/*` contient des composants de présentation pilotés par props.
- `src/app/page.tsx` garde la route App Router, `dashboard-client.tsx` connecte le hook aux composants.

## Commandes

```bash
npm run dev
npm run lint
npm run build
```
