# PR - Essingan Flow Manager

## Résumé

Implémentation d'un dashboard de gestion des flux pour la solution Essingan.

## Périmètre fonctionnel

- Données mockées dans un fichier JSON dédié.
- Grille responsive de cartes interactives.
- Recherche par nom en temps réel.
- Compteurs dynamiques synchronisés avec le filtre actif.
- Toggle Active/Inactive immédiat sur chaque carte.
- Interface réalisée uniquement avec Tailwind CSS.

## Architecture

```txt
src/
  app/
    dashboard-client.tsx
    globals.css
    layout.tsx
    page.tsx
  components/
    Card.tsx
    Counter.tsx
    FlowDashboard.tsx
    SearchBar.tsx
  data/
    streams.json
  hooks/
    useDataStreams.ts
  services/
    api.ts
  types/
    data-stream.ts
```

La route `page.tsx` reste légère. Le pont client `dashboard-client.tsx` connecte `useDataStreams` aux composants de présentation, qui reçoivent leurs données par props.

## Validation

- `npm run lint`
- `npm run build`
- Vérification navigateur locale sur le dashboard

## Protocole Git

| Principe | Preuves |
| --- | --- |
| Atomic Commits | `chore: initialize next app scaffold`, `feat: add data stream state layer`, `feat: build flow manager dashboard`, `docs: document implementation workflow` |
| Conventional | Commits au format `type: description` avec `chore`, `feat`, `docs` et `merge` |
| Branching | Branches propres `feature/data-layer`, `feature/dashboard`, `feature/docs` |
| Git Stash | Utilisé localement pour sécuriser les changements de contexte pendant le développement |
| Merge/Rebase | Merges explicites `merge: feature/data-layer`, `merge: feature/dashboard`, `merge: feature/docs` |
| History Cleanliness | Historique reconstruit en étapes lisibles: scaffold, données, dashboard, documentation |
| Git Ignore | `.gitignore` exclut `node_modules/`, `.next/`, `out/`, `dist/`, `.env*`, logs et fichiers éditeur/OS |
| PR Simulation | Ce fichier décrit le périmètre, l'architecture, les validations et le workflow |
