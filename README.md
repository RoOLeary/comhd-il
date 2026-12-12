# comhdháil

Conference companion app (programme, badge QR, live scanner, delegate directory). Split from [app-scaffold](../app-scaffold) so the storefront template and this demo ship as separate projects. For a help-centre and chat sibling, see [`../knowledgebase`](../knowledgebase).

## Preview

Example flow on device (home → search → speakers → sessions → profile → badge → drawer → scan → news):

<p align="center">
  <a href="docs/app-preview.mp4">
    <img src="docs/app-preview.gif" alt="Comhdháil app walkthrough" width="320" />
  </a>
</p>

<p align="center">
  <sub>Animated preview · <a href="docs/app-preview.mp4">full MP4</a> (~1.8&nbsp;MB)</sub>
</p>

<p align="center">
  <img src="docs/screeners/04-sessions.png" alt="Sessions" width="180" />
  &nbsp;
  <img src="docs/screeners/06-badge.png" alt="Badge pass" width="180" />
  &nbsp;
  <img src="docs/screeners/09-news.png" alt="News" width="180" />
</p>

Assets live under [`docs/`](docs/): [`screeners/`](docs/screeners/) (PNG stills), [`app-preview.mp4`](docs/app-preview.mp4), [`index.html`](docs/index.html) (marketing page, cogar.ie–style). Local marketing site:

```bash
npm run marketing   # http://localhost:3456
```

<details>
<summary>Screener stills (from the same recording)</summary>

| File | Screen |
| ---- | ------ |
| `01-home.png` | Home — ticker, featured sessions |
| `02-search.png` | Directory search |
| `03-speaker.png` | Speaker profile |
| `04-sessions.png` | Sessions, day pager, Q&A |
| `05-profile.png` | Profile |
| `06-badge.png` | Badge pass (QR) |
| `07-drawer.png` | Navigation drawer |
| `08-scan.png` | Scan |
| `09-news.png` | News — saved + latest |

</details>

> **Note:** GitHub’s README renderer does not play in-repo MP4s inline. This repo uses an animated GIF for the walkthrough. For a native `<video>` player on github.com, edit `README.md` in the web UI, drag in `docs/app-preview.mp4`, and replace the GIF `src` with the `github.com/user-attachments/assets/…` URL GitHub inserts (10&nbsp;MB limit on free plans).

## Run

```bash
npm install
npm start
```

Demo sign-in: any email + password (6+ chars). Use an email containing `press` or enable **Press credentials** in Settings for media lounge access.

## Stack

Expo SDK 58, Expo Router (drawer + tabs), Zustand, `expo-camera` QR scanning, Outfit, Reanimated.

Seed content: `src/data/conference.ts`, `src/data/directory.ts`.