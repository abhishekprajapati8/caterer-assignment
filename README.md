
Project Name: P3 - Catering Search Platform

Backend:
-config - db.js {database connection at local}
- models - {contain how to store data in db =>schema}
- index.js (all apis inside)

Frontend:
- src/main.jsx
- src/api.js
- src/pages/Caterers.jsx
- src/components/CatererCard.jsx 
## How to Run

**Terminal 1 - Backend:**
```bash
cd Backend
npm install

backend ..........
npm start
frontend............
npm run dev
```

Open: http://localhost:3000/caterers

## API Endpoints

- `GET /api/caterers` → get all caterers
- `GET /api/caterers/:id` → get one caterer
- `POST /api/caterers` → add new caterer

## What the Frontend Does

1. Fetches caterers from backend API
2. Shows them in cards
3. Search by name
4. Filter by max price per plate
