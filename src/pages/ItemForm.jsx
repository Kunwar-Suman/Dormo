/**
 * ItemForm.jsx
 * One form used for both Create and Edit.
 * - Create: /items/new → empty form, on submit we addItem() and go to /items
 * - Edit: /items/:id/edit → form filled with item, on submit we updateItem() and go to /items
 */
import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useItems } from '../context/ItemsContext';
import './ItemForm.css';

const emptyItem = {
  name: '',
  category: '',
  price: '',
  description: '',
  imageUrl: '',
  stock: '',
};

export default function ItemForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getItemById, addItem, updateItem, loading, error } = useItems();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(emptyItem);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isEdit || !id || loading) return;
    const item = getItemById(id);
    if (item) {
      setForm({
        name: item.name ?? '',
        category: item.category ?? '',
        price: String(item.price ?? ''),
        description: item.description ?? '',
        imageUrl: item.imageUrl ?? '',
        stock: String(item.stock ?? ''),
      });
    }
  }, [id, isEdit, loading, getItemById]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field when user types
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.category.trim()) next.category = 'Category is required';
    if (form.price === '' || isNaN(Number(form.price)) || Number(form.price) < 0) {
      next.price = 'Enter a valid price (number ≥ 0)';
    }
    if (form.stock === '' || isNaN(Number(form.stock)) || Number(form.stock) < 0) {
      next.stock = 'Enter a valid stock (number ≥ 0)';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      name: form.name.trim(),
      category: form.category.trim(),
      price: Number(form.price),
      description: form.description.trim(),
      imageUrl: form.imageUrl.trim(),
      stock: Number(form.stock),
    };

    if (isEdit) {
      updateItem(id, payload);
    } else {
      addItem(payload);
    }
    navigate('/items');
  }

  if (loading) return <div className="page-message">Loading...</div>;
  if (error) return <div className="page-message error">Error: {error}</div>;
  if (isEdit && !getItemById(id)) {
    return (
      <div className="page-message">
        Item not found. <Link to="/items">Back to list</Link>
      </div>
    );
  }

  return (
    <div className="item-form-page">
      <Link to="/items" className="back-link">
        ← Back to list
      </Link>
      <h1>{isEdit ? 'Edit Item' : 'Add New Item'}</h1>

      <form onSubmit={handleSubmit} className="item-form">
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Item name"
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <input
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="e.g. Electronics"
          />
          {errors.category && <span className="field-error">{errors.category}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Price *</label>
            <input
              id="price"
              name="price"
              type="number"
              step="0.01"
              min="0"
              value={form.price}
              onChange={handleChange}
              placeholder="0.00"
            />
            {errors.price && <span className="field-error">{errors.price}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="stock">Stock *</label>
            <input
              id="stock"
              name="stock"
              type="number"
              min="0"
              value={form.stock}
              onChange={handleChange}
              placeholder="0"
            />
            {errors.stock && <span className="field-error">{errors.stock}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            placeholder="Optional description"
          />
        </div>

        <div className="form-group">
          <label htmlFor="imageUrl">Image URL</label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="url"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder="https://..."
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEdit ? 'Save changes' : 'Create item'}
          </button>
          <Link to="/items" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
