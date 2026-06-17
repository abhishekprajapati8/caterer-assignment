require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const Caterer = require("./models/Caterer");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

function formatCaterer(caterer) {
  const obj = caterer.toObject ? caterer.toObject() : caterer;

  return {
    id: obj._id.toString(),
    name: obj.name,
    location: obj.location,
    pricePerPlate: obj.pricePerPlate,
    cuisines: obj.cuisines,
    rating: obj.rating,
  };
}

function isValidCaterer(body) {
  const { name, location, pricePerPlate, cuisines, rating } = body;

  if (!name || typeof name !== "string") return false;
  if (!location || typeof location !== "string") return false;
  if (typeof pricePerPlate !== "number" || pricePerPlate <= 0) return false;
  if (!Array.isArray(cuisines) || cuisines.length === 0) return false;
  if (typeof rating !== "number" || rating < 0 || rating > 5) return false;

  return true;
}

app.get("/api/caterers", async (req, res) => {
  try {
    const caterers = await Caterer.find().sort({ createdAt: -1 });
    res.json(caterers.map(formatCaterer));
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch caterers" });
  }
});

app.get("/api/caterers/:id", async (req, res) => {
  try {
    const caterer = await Caterer.findById(req.params.id);

    if (!caterer) {
      return res.status(404).json({ error: "Caterer not found" });
    }

    res.json(formatCaterer(caterer));
  } catch (error) {
    res.status(400).json({ error: "Invalid caterer id" });
  }
});

app.post("/api/caterers", async (req, res) => {
  if (!isValidCaterer(req.body)) {
    return res.status(400).json({ error: "Invalid caterer data" });
  }

  try {
    const caterer = await Caterer.create({
      name: req.body.name,
      location: req.body.location,
      pricePerPlate: req.body.pricePerPlate,
      cuisines: req.body.cuisines,
      rating: req.body.rating,
    });

    res.status(201).json(formatCaterer(caterer));
  } catch (error) {
    res.status(500).json({ error: "Failed to create caterer" });
  }
});

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
  });
}

startServer();
