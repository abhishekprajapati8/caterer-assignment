const Caterer = require("./models/Caterer");

const caterer = await Caterer.create({
  name: "Royal Caterers",
  location: "Mumbai",
  pricePerPlate: 500,
  cuisines: ["North Indian", "Chinese"],
  rating: 4.5
});