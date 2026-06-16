function CatererCard({ caterer }) {
  return (
    <div className="card">
      <h2>{caterer.name}</h2>
      <p>Location: {caterer.location}</p>
      <p>Price: ₹{caterer.pricePerPlate} / plate</p>
      <p>Rating: {caterer.rating} ★</p>
      <p>Cuisines: {caterer.cuisines.join(", ")}</p>
    </div>
  );
}

export default CatererCard;
