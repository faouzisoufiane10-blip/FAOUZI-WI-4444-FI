# wifite2 — Landing Page 

https://faouzi01.netlify.app


A single-page marketing site for **wifite2**, a Python tool for auditing wireless
networks. The page presents wifite2's attack methods (WPS Pixie-Dust, WPS PIN,
PMKID, WPA handshake, WEP), the required tooling, what's new in the rewrite, and
install instructions.

The content is derived from the [wifite2 project README](https://github.com/derv82/wifite2).

## Design

A dark **terminal / phosphor** aesthetic that reflects wifite2's identity as a
CLI auditing tool:

- Off-black background with phosphor-green and amber accents.
- `JetBrains Mono` for all UI and code; `Syne` as the display heading face.
- Atmospheric layers: scanlines, film grain, a subtle grid, and a slow vertical
  scan sweep.
- An animated terminal mock in the hero that simulates a wifite session
  (Pixie-Dust crack).

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript 5.9 (strict mode) |
| Deployment | Netlify |

## Getting Started

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

The dev server runs on `http://localhost:3000`.

## Project Structure

```
src/
├── data/
│   └── content.ts        # Typed content: attackMethods, tools, improvements.
├── routes/
│   ├── __root.tsx        # Root layout: metadata, scanlines/grain body wrapper.
│   └── index.tsx         # The single landing page (all sections).
├── router.tsx            # TanStack Router setup with scroll restoration.
└── styles.css            # Tailwind import + theme tokens + animations.
```

All page content lives in `src/data/content.ts` as typed, exported arrays. Edit
those arrays to update the page.

## Build

```bash
npm run build
```

The production build is output to `dist/client` and deployed via Netlify
(see `netlify.toml`).

## License

The wifite2 project itself is GPL-2.0. This landing page is provided as-is.
