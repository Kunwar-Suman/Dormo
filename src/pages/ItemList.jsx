/**
 * ItemList.jsx
 * Shows all items in a simple table (or stacked cards on small screens).
 * Each row has Edit and Delete buttons.
 */
import { Link } from 'react-router-dom';
import { useItems } from '../context/ItemsContext';
import './ItemList.css';

export default function ItemList() {
  const { items, loading, error, deleteItem } = useItems();

  function handleDelete(id, name) {
    const ok = window.confirm(`Delete "${name}"? This cannot be undone.`);
    if (ok) deleteItem(id);
  }

  if (loading) return <div className="page-message">Loading items...</div>;
  if (error) return <div className="page-message error">Error: {error}</div>;
  if (items.length === 0) return <div className="page-message">No items yet. Add one!</div>;

  return (
    <div className="item-list-page">
      <h1>Item Manager</h1>
      <Link to="/items/new" className="btn btn-primary">
        Add New Item
      </Link>

      <div className="list-wrap">
        <table className="item-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <Link to={`/items/${item.id}`}>{item.name}</Link>
                </td>
                <td>{item.category}</td>
                <td>${Number(item.price).toFixed(2)}</td>
                <td>{item.stock}</td>
                <td className="actions">
                  <Link to={`/items/${item.id}/edit`} className="btn btn-small">
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="btn btn-small btn-danger"
                    onClick={() => handleDelete(item.id, item.name)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Same data as cards on small screens */}
      <div className="item-cards">
        {items.map((item) => (
          <div key={item.id} className="item-card">
            <div className="card-main">
              <Link to={`/items/${item.id}`}>{item.name}</Link>
              <span className="card-category">{item.category}</span>
              <span className="card-price">${Number(item.price).toFixed(2)}</span>
            </div>
            <div className="card-actions">
              <Link to={`/items/${item.id}/edit`} className="btn btn-small">
                Edit
              </Link>
              <button
                type="button"
                className="btn btn-small btn-danger"
                onClick={() => handleDelete(item.id, item.name)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
