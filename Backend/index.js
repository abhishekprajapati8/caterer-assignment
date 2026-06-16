const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;
const dataFile = path.join(__dirname, "data", "caterers.json");

app.use(cors());
app.use(express.json());

// Read caterers from JSON file
function getCaterers() {
  const data = fs.readFileSync(dataFile, "utf-8");
  return JSON.parse(data);
}

// Save caterers to JSON file
function saveCaterers(caterers) {
  fs.writeFileSync(dataFile, JSON.stringify(caterers, null, 2));
}

// Check POST data is valid
function isValidCaterer(body) {
  const { name, location, pricePerPlate, cuisines, rating } = body;

  if (!name || typeof name !== "string") return false;
  if (!location || typeof location !== "string") return false;
  if (typeof pricePerPlate !== "number" || pricePerPlate <= 0) return false;
  if (!Array.isArray(cuisines) || cuisines.length === 0) return false;
  if (typeof rating !== "number" || rating < 0 || rating > 5) return false;

  return true;
}

// GET all caterers
app.get("/api/caterers", (req, res) => {
  res.json(getCaterers());
});

// GET one caterer by id
app.get("/api/caterers/:id", (req, res) => {
  const caterer = getCaterers().find((c) => c.id === req.params.id);

  if (!caterer) {
    return res.status(404).json({ error: "Caterer not found" });
  }

  res.json(caterer);
});

// POST new caterer
app.post("/api/caterers", (req, res) => {
  if (!isValidCaterer(req.body)) {
    return res.status(400).json({ error: "Invalid caterer data" });
  }

  const caterers = getCaterers();
  const newCaterer = {
    id: String(Date.now()),
    name: req.body.name,
    location: req.body.location,
    pricePerPlate: req.body.pricePerPlate,
    cuisines: req.body.cuisines,
    rating: req.body.rating,
  };

  caterers.push(newCaterer);
  saveCaterers(caterers);

  res.status(201).json(newCaterer);
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
