# comhdháil

Conference companion app (programme, badge QR, live scanner, delegate directory). Split from [app-scaffold](../app-scaffold) so the storefront template and this demo ship as separate projects. For a help-centre and chat sibling, see [`../knowledgebase`](../knowledgebase).

## Run

```bash
npm install
npm start
```

Demo sign-in: any email + password (6+ chars). Use an email containing `press` or enable **Press credentials** in Settings for media lounge access.

## Stack

Expo SDK 58, Expo Router (drawer + tabs), Zustand, `expo-camera` QR scanning, Outfit, Reanimated.

Seed content: `src/data/conference.ts`, `src/data/directory.ts`.# comhd-il
