/**
 * ItemsContext.jsx
 * Holds the list of items in one place so any page can read/update without prop drilling.
 * We load products.json once when the app starts and never change that file.
 */
import { createContext, useContext, useState, useEffect } from 'react';

export const ItemsContext = createContext(null);

export function useItems() {
  const value = useContext(ItemsContext);
  if (value == null) {
    throw new Error('useItems must be used inside ItemsProvider');
  }
  return value;
}

export function ItemsProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load products.json one time when the app mounts
  useEffect(() => {
    fetch('/products.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load products');
        return res.json();
      })
      .then((data) => {
        setItems(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Add a new item
  function addItem(newItem) {
    const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
    const now = new Date().toISOString();
    setItems((prev) => [
      ...prev,
      { ...newItem, id: nextId, createdAt: now, updatedAt: now },
    ]);
  }

  // Update an existing item 
  function updateItem(id, updatedItem) {
    const now = new Date().toISOString();
    setItems((prev) =>
      prev.map((item) =>
        item.id === Number(id) ? { ...item, ...updatedItem, updatedAt: now } : item
      )
    );
  }

  // Remove an item 
  function deleteItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== Number(id)));
  }

  // Get one item by id 
  function getItemById(id) {
    return items.find((item) => item.id === Number(id));
  }

  const value = {
    items,
    loading,
    error,
    addItem,
    updateItem,
    deleteItem,
    getItemById,
  };

  return <ItemsContext.Provider value={value}>{children}</ItemsContext.Provider>;
}
