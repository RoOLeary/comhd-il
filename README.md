# comhdháil

Conference companion app (programme, badge QR, live scanner, delegate directory). Split from [app-scaffold](../app-scaffold) so the storefront template and this demo ship as separate projects. For a help-centre and chat sibling, see [`../knowledgebase`](../knowledgebase).

## Preview

<p align="center">
  <video src="docs/app-preview.mp4" width="280" autoplay loop muted playsinline>
    <a href="docs/app-preview.mp4">App walkthrough (MP4)</a>
  </video>
</p>

<p align="center">
  <img src="docs/screeners/01-home.png" alt="Comhdháil home screen" width="280" />
</p>

<p align="center">
  <img src="docs/screeners/04-sessions.png" alt="Sessions" width="200" />
  &nbsp;
  <img src="docs/screeners/06-badge.png" alt="Badge pass" width="200" />
  &nbsp;
  <img src="docs/screeners/09-news.png" alt="News" width="200" />
</p>

Full recording source: device screen capture (~65s). Repo copy: [`docs/app-preview.mp4`](docs/app-preview.mp4) (compressed). Stills: [`docs/screeners/`](docs/screeners/). Marketing layout (cogar.ie–style): [`docs/index.html`](docs/index.html).

```bash
npm run marketing   # http://localhost:3456
```

| Screener | Screen |
| -------- | ------ |
| `01-home.png` | Home — ticker, featured sessions |
| `02-search.png` | Directory search |
| `03-speaker.png` | Speaker profile |
| `04-sessions.png` | Sessions, day pager, Q&A |
| `05-profile.png` | Profile |
| `06-badge.png` | Badge pass (QR) |
| `07-drawer.png` | Navigation drawer |
| `08-scan.png` | Scan |
| `09-news.png` | News — saved + latest |

## Run

```bash
npm install
npm start
```

Demo sign-in: any email + password (6+ chars). Use an email containing `press` or enable **Press credentials** in Settings for media lounge access.

## Stack

Expo SDK 58, Expo Router (drawer + tabs), Zustand, `expo-camera` QR scanning, Outfit, Reanimated.

Seed content: `src/data/conference.ts`, `src/data/directory.ts`.