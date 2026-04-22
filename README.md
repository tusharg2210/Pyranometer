# Pyranometer — Solar monitoring dashboard

A minimal React dashboard for real-time solar readings from an **ESP32** via **Firebase Realtime Database**. It shows voltage, current, power, and irradiance with live charts, plus a **Presentation** page (project overview, circuit image, components, firmware notes).

## Features

- Live subscription to RTDB path `solar` (voltage, current, power, irradiance)
- Responsive layout with **Tailwind CSS v4**
- Charts built with **Recharts**
- Two routes: **Dashboard** and **Presentation**
- Static schematic: `public/circuit-diagram.png` (replace to update the diagram)

## Tech stack

- [Vite](https://vitejs.dev/) · [React 19](https://react.dev/) · [React Router](https://reactrouter.com/)
- [Firebase](https://firebase.google.com/) (Realtime Database client SDK)
- [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- [Recharts](https://recharts.org/)

## Prerequisites

- **Node.js** 18+ (20+ recommended)
- A Firebase project with **Realtime Database** enabled
- Data published under a `solar` object, for example:

```json
{
  "solar": {
    "voltage": 0,
    "current": 0,
    "power": 0,
    "irradiance": 0
  }
}
```

## Setup

1. Clone the repository and install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file from the example:

   ```bash
   cp .env.example .env
   ```

3. Set your Firebase web app values:

   - `VITE_FIREBASE_API_KEY` — from Firebase console (Project settings → Your apps)
   - `VITE_FIREBASE_DATABASE_URL` — Realtime Database root URL (e.g. `https://<project>-default-rtdb.<region>.firebasedatabase.app/`)

   These variables are exposed to the browser (Vite `VITE_*` prefix). Protect your data with **RTDB security rules**, not by hiding the API key.

4. Run the dev server:

   ```bash
   npm run dev
   ```

## Scripts

| Command           | Description                    |
| ----------------- | ------------------------------ |
| `npm run dev`     | Start Vite dev server          |
| `npm run build`   | Production build → `dist/`     |
| `npm run preview` | Preview the production build   |

## Deployment

Build output is **`dist/`**. Configure the host to serve `index.html` for client-side routes (SPA).

This repo includes **`vercel.json`** with a catch-all rewrite to `/index.html` for Vercel.

**Vercel / Netlify (typical):**

- Build command: `npm run build`
- Publish directory: `dist`
- Add the same `VITE_FIREBASE_*` environment variables in the project settings

## Project structure

```
src/
  App.jsx                 # Routes
  main.jsx                # Entry
  index.css               # Tailwind + theme
  lib/firebase.js         # Firebase init
  hooks/useSolarStream.js # RTDB listener + history buffer
  pages/
    DashboardPage.jsx
    ProjectPage.jsx       # Presentation slides
  components/
    layout/               # App shell, top nav
    dashboard/            # Metrics, charts, connection status
    project/              # Block diagram, circuit figure
public/
  circuit-diagram.png     # Schematic shown on Presentation page
```

## License

Private / educational use unless you add an explicit license.
# Pyranometer
