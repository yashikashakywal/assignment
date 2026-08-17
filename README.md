# EV Mitra — Full Stack Developer Intern Assessment

Find trusted EV service centres near you — search, compare, and book a service
slot online. Built for the EV Mitra Full Stack Developer Intern technical
assessment.

## Tech stack

- **Frontend:** React 18 (Vite), React Router, Tailwind CSS
- **Backend:** Node.js + Express
- **Data:** In-memory mock data, structured so it maps cleanly onto a real
  database (see "Data model" below)
- **Version control:** Git + GitHub

## Project structure

```
ev-mitra/
  backend/            Express API (service centres, services, bookings)
    src/
      data/            mock "database" — swap for a real DB layer
      routes/          service-centres.js, services.js, bookings.js
      server.js
  frontend/           React + Vite + Tailwind SPA
    src/
      api/client.js    single fetch layer
      components/
      pages/
      App.jsx
```

## Quick start (local)

You need two terminals — one for the API, one for the app.

```bash
# Terminal 1 — backend
cd backend
npm install
npm start                 # http://localhost:5001

# Terminal 2 — frontend
cd frontend
npm install
cp .env.example .env      # VITE_API_URL=http://localhost:5001
npm run dev                # http://localhost:5173
```

Open `http://localhost:5173`. The frontend calls the backend for every screen
— there is no hardcoded data on the client side.

## Data model

| Entity        | Key fields |
|----------------|-----------|
| **ServiceCentre** | id, name, city, area, address, phone, email, lat/lng, rating, reviewCount, status (open/busy/closed), verified, distanceKm, serviceCategories[], services[], timings, reviews[] |
| **Service**       | id, name, durationMins, price |
| **Booking**       | id, status, createdAt, customerName, phone, email, vehicleModel, serviceCentreId, serviceId, preferredDate, preferredTime, notes |

`Vehicle` is currently represented inline on the booking (`vehicleModel`) — in
a production schema this would be its own table linked to a `Customer`, with
`Booking` referencing `customerId` + `vehicleId` instead of embedding text.

## API

| Method | Path | Notes |
|--------|------|-------|
| GET | `/service-centres` | Query params: `city`, `q`, `category`, `status` |
| GET | `/service-centres/:id` | 404 if not found |
| GET | `/services` | Deduplicated service catalog |
| POST | `/bookings` | Validates payload, returns `201` + booking or `400` + field errors |

Full request/response examples are in `backend/README.md`.

## Features implemented against the brief

- All 5 mandatory screens: Home, Service Centres, Service Centre Details,
  Book Service, About/Contact.
- Search by city/area/name, filter by category and status.
- Loading, empty, and error states on every data-driven screen.
- Client-side **and** server-side booking validation, with a clear
  confirmation state (reference ID + summary).
- Responsive, mobile-first layout; visible keyboard focus; battery-bar rating
  component in place of generic stars (contrast-checked).
- SEO meta tags in `index.html`.
- No secrets or credentials committed — `.env.example` files provided.

## Known limitations / not implemented

- Authentication and an admin dashboard were out of scope for this pass
  (listed as bonus items in the brief).
- Map is a labeled placeholder showing lat/lng — no live map SDK wired in.
- No automated test suite yet.
- Data is in-memory and resets on server restart — intentional for the mock
  data phase; swapping in Postgres/Mongo only requires changing
  `backend/src/data/*.js`.

## Deployment

See `backend/README.md` and `frontend/README.md` for step-by-step Render
(backend) and Vercel (frontend) instructions. After deploying the backend,
set the frontend's `VITE_API_URL` environment variable to the deployed API
URL before deploying the frontend.

## Disclosure

Scaffolded and implemented with AI assistance (Claude) based on the assignment
brief; reviewed and testable end-to-end via the setup steps above.
