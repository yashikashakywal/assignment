# EV Mitra — Backend API

Express REST API serving service centres, services, and bookings.

## Setup

```bash
cd backend
npm install
npm run dev      # nodemon-style, restarts on change (needs Node 18+)
# or
npm start
```

Server runs on `http://localhost:5001` by default (override with `PORT` env var).

## Data layer

`src/data/*.js` holds in-memory mock data standing in for a real database.
To connect a real DB (e.g. PostgreSQL via Prisma, or MongoDB via Mongoose):

1. Replace the arrays in `src/data/serviceCentres.js` / `bookings.js` with a
   repository module exposing the same read/write functions used in the routes.
2. Routes in `src/routes/*.js` don't need to change beyond swapping the import.

## Endpoints

| Method | Path                     | Description                          |
|--------|--------------------------|---------------------------------------|
| GET    | `/health`                | Health check                          |
| GET    | `/service-centres`       | List centres. Query: `city`, `q`, `category`, `status` |
| GET    | `/service-centres/:id`   | Single centre with services & reviews |
| GET    | `/services`              | Unique service catalog                |
| POST   | `/bookings`              | Create a booking (validated)          |
| GET    | `/bookings`              | List bookings (demo/admin use)        |
| GET    | `/bookings/:id`          | Single booking                        |

### POST /bookings — request body

```json
{
  "customerName": "Aman Verma",
  "phone": "9876543210",
  "email": "aman@example.com",
  "vehicleModel": "Tata Nexon EV",
  "serviceCentreId": "sc_001",
  "serviceId": "svc_battery_health",
  "preferredDate": "2026-08-20",
  "preferredTime": "11:00 AM",
  "notes": "Optional notes"
}
```

Validation errors return `400` with an `errors` object keyed by field.
Success returns `201` with the created booking.

## Deployment (suggested)

Any Node host works (Render, Railway, Fly.io, a small VM). Example — Render:

1. Push this repo to GitHub.
2. Create a new **Web Service** on Render, root directory `backend`.
3. Build command: `npm install`. Start command: `npm start`.
4. Set `PORT` is provided automatically by Render; no other env vars required
   for the mock-data version.
5. Copy the deployed URL into the frontend's `VITE_API_URL`.
