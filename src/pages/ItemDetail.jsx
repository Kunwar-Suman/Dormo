/**
 * ItemDetail.jsx
 * Shows all fields for one item. Back link goes to the list.
 */
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useItems } from '../context/ItemsContext';
import './ItemDetail.css';

export default function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getItemById, loading, error } = useItems();
  const item = getItemById(id);

  if (loading) return <div className="page-message">Loading...</div>;
  if (error) return <div className="page-message error">Error: {error}</div>;
  if (!item) {
    return (
      <div className="page-message">
        Item not found. <Link to="/items">Back to list</Link>
      </div>
    );
  }

  return (
    <div className="item-detail-page">
      <Link to="/items" className="back-link">
        ← Back to list
      </Link>
      <h1>{item.name}</h1>

      <div className="detail-grid">
        <div className="detail-row">
          <span className="label">Category</span>
          <span className="value">{item.category}</span>
        </div>
        <div className="detail-row">
          <span className="label">Price</span>
          <span className="value">${Number(item.price).toFixed(2)}</span>
        </div>
        <div className="detail-row">
          <span className="label">Stock</span>
          <span className="value">{item.stock}</span>
        </div>
        <div className="detail-row full">
          <span className="label">Description</span>
          <span className="value">{item.description}</span>
        </div>
        <div className="detail-row full">
          <span className="label">Image URL</span>
          <span className="value url">{item.imageUrl}</span>
        </div>
        <div className="detail-row">
          <span className="label">Created</span>
          <span className="value">{new Date(item.createdAt).toLocaleString()}</span>
        </div>
        <div className="detail-row">
          <span className="label">Updated</span>
          <span className="value">{new Date(item.updatedAt).toLocaleString()}</span>
        </div>
      </div>

      <div className="detail-actions">
        <Link to={`/items/${item.id}/edit`} className="btn btn-primary">
          Edit this item
        </Link>
        <button type="button" className="btn btn-secondary" onClick={() => navigate('/items')}>
          Back to list
        </button>
      </div>
    </div>
  );
}
