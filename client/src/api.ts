export const API_URL = "http://localhost:7000";

export async function fetchHealth() {
  try {
    const res = await fetch(`${API_URL}/api/health`);
    const data = await res.json();
    return data.message;
  } catch {
    return "❌ Cannot reach backend";
  }
}

export async function fetchItems() {
  try {
    const res = await fetch(`${API_URL}/api/items`);
    const data = await res.json();
    return data.items;
  } catch {
    return [];
  }
}

export async function addItem(name: string) {
  try {
    const res = await fetch(`${API_URL}/api/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error("Failed to add item");
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}
