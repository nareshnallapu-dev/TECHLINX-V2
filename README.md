# Techlinx Website

React + Tailwind frontend, Node.js (Express) + MongoDB backend.

## Structure

```
techlinx/
├── frontend/   React (Vite) + Tailwind CSS
└── backend/    Express API + Mongoose (MongoDB)
```

## Run locally

Requires Node 18+ and a MongoDB instance (local or Atlas).

```bash
# 1. Backend
cd backend
cp .env.example .env      # set MONGODB_URI
npm install
npm run dev               # http://localhost:5000

# 2. Frontend (new terminal)
cd frontend
npm install
npm run dev               # http://localhost:5173  (proxies /api to :5000)
```

## API

| Method | Route          | Description                    |
|--------|----------------|--------------------------------|
| GET    | /api/health    | Health check                   |
| POST   | /api/contact   | Save a lead from the contact form (`name, email, company, interest, message`) |

Leads are stored in the `leads` collection.

## Images

Drop your hero photo at `frontend/public/images/hero.jpg`. Without it, the hero shows a blue gradient.

## Production

- Frontend: `npm run build` → deploy `frontend/dist` (set `VITE_API_URL` to your API URL).
- Backend: set `MONGODB_URI`, `CLIENT_ORIGIN` (your site URL) and run `npm start`.

## FastAPI instead of Node?

The frontend only calls `POST /api/contact`, so any backend that implements that route works.
