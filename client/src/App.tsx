import { useEffect, useState } from "react";
import { fetchHealth, fetchItems, addItem } from "./api";

function App() {
  const [healthMessage, setHealthMessage] = useState("Loading health...");
  const [items, setItems] = useState<{ id: number; name: string }[]>([]);
  const [newItem, setNewItem] = useState("");

  const loadItems = async () => {
    const fetchedItems = await fetchItems();
    setItems(fetchedItems);
  };

  const handleAddItem = async () => {
    if (!newItem.trim()) return;
    const added = await addItem(newItem.trim());
    if (added) {
      setItems([...items, added]);
      setNewItem("");
    }
  };

  useEffect(() => {
    const init = async () => {
      const health = await fetchHealth();
      setHealthMessage(health);
      await loadItems();
    };
    init();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6 gap-6">
      <h1 className="text-3xl">{healthMessage}</h1>

      {/* Add item form */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="New item name"
          className="p-2 rounded text-black"
        />
        <button
          onClick={handleAddItem}
          className="bg-green-500 p-2 rounded hover:bg-green-600"
        >
          Add Item
        </button>
        <button
          onClick={loadItems}
          className="bg-blue-500 p-2 rounded hover:bg-blue-600"
        >
          Refresh
        </button>
      </div>

      {/* Items list */}
      <ul className="space-y-2 w-full max-w-sm">
        {items.map((item) => (
          <li key={item.id} className="bg-gray-800 p-2 rounded">
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
