# EV Mitra — Frontend

React (Vite) + Tailwind CSS single-page app.

## Setup

```bash
cd frontend
npm install
cp .env.example .env    # set VITE_API_URL if backend isn't on localhost:5001
npm run dev              # http://localhost:5173
```

## Build

```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build locally
```

## Structure

```
src/
  api/client.js        # single fetch layer talking to the backend
  components/           # Navbar, Footer, ServiceCentreCard, BatteryRating, states...
  data/categories.js    # shared service-category metadata
  pages/
    Home.jsx
    ServiceCentres.jsx        # search + filter + list
    ServiceCentreDetails.jsx
    BookService.jsx           # booking form + confirmation state
    AboutContact.jsx
  App.jsx               # routes
```

## Deployment (Vercel)

1. Push to GitHub.
2. Import the repo in Vercel, set **Root Directory** to `frontend`.
3. Framework preset: Vite. Build command: `npm run build`. Output dir: `dist`.
4. Add an environment variable `VITE_API_URL` pointing at your deployed backend.
5. Deploy.
