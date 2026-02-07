/**
 * App.jsx
 * Sets up React Router and wraps the app with ItemsProvider so every page can use useItems().
 * Routes match the assignment: /items, /items/:id, /items/new, /items/:id/edit
 */
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ItemsProvider } from './context/ItemsContext';
import ItemList from './pages/ItemList';
import ItemDetail from './pages/ItemDetail';
import ItemForm from './pages/ItemForm';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <ItemsProvider>
        <div className="app">
          <Routes>
            <Route path="/" element={<Navigate to="/items" replace />} />
            <Route path="/items" element={<ItemList />} />
            <Route path="/items/new" element={<ItemForm />} />
            <Route path="/items/:id" element={<ItemDetail />} />
            <Route path="/items/:id/edit" element={<ItemForm />} />
            <Route path="*" element={<Navigate to="/items" replace />} />
          </Routes>
        </div>
      </ItemsProvider>
    </BrowserRouter>
  );
}
