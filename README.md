# ASAP Holidays

Full-stack travel booking and custom trip planning application built with React, Vite, React Router DOM, and a Node.js + Express backend with configurable local JSON persistence.

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and adjust optional settings:
   ```bash
   cp .env.example .env
   ```
3. Start development server (Express + Vite middleware on port 3000):
   ```bash
   npm run dev
   ```

## Environment Variables

See `.env.example`:
- `PORT`: Server port (default `3000`)
- `DB_MODE`: `local` (default built-in JSON file store) or `postgres` (integration point)
- `DB_FILE_PATH`: Path for local persistence (default `./data/asap-holidays.json`)
- `ADMIN_PASSCODE`: Optional server-side admin passcode. If omitted, visit `/admin` or `/login` to claim the one-time initial administrator account.
- `PAYMENT_API_KEY`, `HOTEL_INVENTORY_API_KEY`, `FLIGHT_NDC_API_KEY`: Server-side integration placeholders documented in `server/integrations.ts`.

## Production Build & Deployment

1. Build the client bundle:
   ```bash
   npm run build
   ```
2. Start the production Express server serving `dist/` and `/api/*`:
   ```bash
   npm start
   ```
