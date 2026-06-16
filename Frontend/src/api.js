const API_URL = "http://localhost:5000/api/caterers";

export async function getCaterers() {
  const response = await fetch(API_URL);
  return response.json();
}

export async function createCaterer(data) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || "Failed to create caterer");
  }

  return response.json();
}
