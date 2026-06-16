# Catering Search Platform (Simple Version)

## Folder Structure

```
p3/
├── Backend/
│   ├── index.js          ← all API code in one file
│   └── data/caterers.json
└── Frontend/
    └── src/
        ├── main.jsx      ← app entry point
        ├── api.js        ← fetch data from backend
        ├── pages/Caterers.jsx
        └── components/CatererCard.jsx
```

## How to Run

**Terminal 1 - Backend:**
```bash
cd Backend
npm install
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd Frontend
npm install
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
