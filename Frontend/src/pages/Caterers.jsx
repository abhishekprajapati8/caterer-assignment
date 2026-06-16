import { useEffect, useState } from "react";
import CatererCard from "../components/CatererCard";
import { getCaterers, createCaterer } from "../api";

function Caterers() {
  const [caterers, setCaterers] = useState([]);
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [form, setForm] = useState({
    name: "",
    location: "",
    pricePerPlate: "",
    cuisines: "",
    rating: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load caterers when page opens
  useEffect(() => {
    getCaterers().then(setCaterers);
  }, []);

  // Filter by name and price
  const filtered = caterers.filter((c) => {
    const matchName = c.name.toLowerCase().includes(search.toLowerCase());
    const matchPrice = maxPrice === "" || c.pricePerPlate <= Number(maxPrice);
    return matchName && matchPrice;
  });

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      const payload = {
        name: form.name,
        location: form.location,
        pricePerPlate: Number(form.pricePerPlate),
        cuisines: form.cuisines.split(",").map((c) => c.trim()).filter(Boolean),
        rating: Number(form.rating),
      };

      const newCaterer = await createCaterer(payload);
      setCaterers((prev) => [...prev, newCaterer]);
      setForm({
        name: "",
        location: "",
        pricePerPlate: "",
        cuisines: "",
        rating: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div className="container">
      <h1>Catering Search</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="number"
          placeholder="Max price per plate"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      <form className="add-form" onSubmit={handleSubmit}>
        <h2>Add Caterer</h2>
        <input
          name="name"
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={handleFormChange}
          required
        />
        <input
          name="location"
          type="text"
          placeholder="Location"
          value={form.location}
          onChange={handleFormChange}
          required
        />
        <input
          name="pricePerPlate"
          type="number"
          placeholder="Price per plate"
          value={form.pricePerPlate}
          onChange={handleFormChange}
          required
        />
        <input
          name="cuisines"
          type="text"
          placeholder="Cuisines (comma separated)"
          value={form.cuisines}
          onChange={handleFormChange}
          required
        />
        <input
          name="rating"
          type="number"
          min="0"
          max="5"
          step="0.1"
          placeholder="Rating (0–5)"
          value={form.rating}
          onChange={handleFormChange}
          required
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Add Caterer"}
        </button>
      </form>

      <div className="cards">
        {filtered.map((caterer) => (
          <CatererCard key={caterer.id} caterer={caterer} />
        ))}
      </div>

      {filtered.length === 0 && <p>No caterers found.</p>}
    </div>
  );
}

export default Caterers;
