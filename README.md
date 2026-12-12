# comhdháil

Conference and events, done the right way — reference delegate app (programme, badge QR, scanner, directory, networking). White-label platform demo. Split from [app-scaffold](../app-scaffold) so the storefront template and this demo ship as separate projects. For a help-centre and chat sibling, see [`../knowledgebase`](../knowledgebase).

## Preview

<p align="center">
  <img src="docs/screeners/01-home.png" alt="Comhdháil home screen" width="280" />
</p>

More screens and a marketing layout: [`docs/screeners/`](docs/screeners/), [`docs/index.html`](docs/index.html) (`npm run marketing` → http://localhost:3456).

## Run

```bash
npm install
npm start
```

Demo sign-in: any email + password (6+ chars). Use an email containing `press` or enable **Press credentials** in Settings for media lounge access.

## Stack

Expo SDK 58, Expo Router (drawer + tabs), Zustand, `expo-camera` QR scanning, Outfit, Reanimated.

Seed content: `src/data/conference.ts`, `src/data/directory.ts`.