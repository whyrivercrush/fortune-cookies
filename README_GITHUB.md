# 馃崻 Fortune Cookies

> **Anonymous Cookie Relay Platform**
> Zero registration 路 100% anonymous 路 Global relay experience

[![Deployed on Vercel](https://img.shields.io/badge/deployed-on_vercel-black?logo=vercel)](https://114514cookie.vercel.app)
[![React Router v7](https://img.shields.io/badge/React_Router-v7-blue)](https://reactrouter.com)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9-green)](https://leafletjs.com)

[馃寪 Live Demo](https://114514cookie.vercel.app)

---

## What is Fortune Cookies?

Fortune Cookies is a **physical drift bottle project**. I will create a series of unique, unreplicable physical fortune cookies with encryption design. These physical cookies can be passed by different people to all over the world, creating a global relay experience.

- 馃崻 **Unique** 鈥?Each cookie is one-of-a-kind with encryption design
- 馃實 **Global** 鈥?Physical cookies travel across countries
- 馃敆 **Relay** 鈥?Different people pass the cookie forward
- 馃搷 **Track** 鈥?See the cookie's journey on the interactive world map

No sign-up. No tracking. Just pure anonymous connection.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React Router v7 (SSR) |
| Map Engine | Leaflet + CartoDB Dark Matter Tiles |
| UI Components | Radix UI (Dialog, Accordion, Navigation) |
| Styling | CSS Variables + @keyframes Animations |
| Build | Vite + Rolldown |
| Deploy | Vercel (Edge Network) |

**Zero animation libraries** 鈥?all animations are pure CSS + vanilla JS.

---

## Key Features

### Interactive World Map
- Dark-themed CartoDB tiles with custom neon green accents
- Click-to-highlight cookie relay routes
- Animated flowing dashed lines (SVG stroke-dasharray)
- Waypoint markers showing journey stops

### Cookie Relay System
Each cookie has:
- A unique code name (e.g., WHISPER, KINDNESS, SPARK)
- A relay route through multiple cities
- Pass count tracking
- Enabled/Disabled status

### Responsive Design
- Desktop: Full map view with console-frame UI
- Mobile: Optimized layout with touch gestures

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (localhost:5173)
npm run dev

# Build for production
npm run build
```

---

## Project Structure

```
鈹溾攢鈹€ app/
鈹?  鈹溾攢鈹€ __generated__/
鈹?  鈹?  鈹溾攢鈹€ _index.tsx              # Main page (HTML + JS + CSS)
鈹?  鈹?  鈹溾攢鈹€ [world-map]._index.tsx  # World map page
鈹?  鈹?  鈹斺攢鈹€ index.css               # Global styles
鈹?  鈹溾攢鈹€ routes/
鈹?  鈹?  鈹斺攢鈹€ _index.tsx              # Route loaders
鈹?  鈹斺攢鈹€ root.tsx                    # Root component
鈹溾攢鈹€ public/
鈹?  鈹斺攢鈹€ assets/                     # SVG resources
鈹溾攢鈹€ vercel.json                     # Vercel config
鈹斺攢鈹€ package.json
```

---

## Contact

- Email: ne7orare@Gmail.com
- Live: [114514cookie.vercel.app](https://114514cookie.vercel.app)

---

*Built with 鈾?and way too many late nights*
