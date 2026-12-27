# ForestLens AI

ForestLens AI is a full-stack forest-cover alert triage application built with Next.js, React, Leaflet, Recharts, Zod, and Supabase-compatible APIs.

## Features

- Operational overview dashboard
- Filterable alert explorer
- Interactive OpenStreetMap forest alert map
- Cluster and review-priority explanations
- Investigation workspace with labelled demonstration imagery
- Human review decisions with required dismissal reasons
- Audit history
- Responsive application shell

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The app runs in sample-data mode without credentials. Synthetic records are explicitly labelled and are not live satellite observations.

## Environment

Copy `.env.example` to `.env.local`. Supabase and AI variables are optional for the demo. Never expose service-role or AI keys to browser code.

## Database setup

Create a separate Supabase project, then run `supabase/migrations/001_forestlens.sql` in the Supabase SQL editor. Connect the project by setting `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

The current hackathon demo store uses seed records in `lib/sample-data.ts`. It is replaceable with a Supabase-backed repository.

## Scripts

- `npm run dev` - local development
- `npm run build` - production build
- `npm run lint` - lint
- `npm start` - production server

## Demo workflow

1. Open Overview.
2. Open Forest Map and select an alert.
3. Investigate `FL-2026-1796` for a false-positive seasonal-change scenario.
4. Record a Dismissed decision with the Seasonal vegetation change reason.
5. Open Audit History and verify the entry.
6. Refresh to verify the updated record.

## Known limitations

- Supabase credentials are optional and may be connected later; sample mode does not require database access.
- The map uses OpenStreetMap tiles and must not be interpreted as dated satellite evidence.
- Dated imagery is synthetic demonstration imagery, not real observation data.
- Review priority is deterministic and explainable, not a probability of illegal activity.
