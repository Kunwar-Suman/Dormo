# Item Manager Portal

React app to list, view, create, edit, and delete items. Data from `public/products.json` (in-memory; resets on refresh).

## Tech Stack

React, React Router, Context API, Vite, plain CSS.

## Setup & Run

```bash
npm install
npm start
```

Open [http://localhost:5173](http://localhost:5173).

## Routes

| Route | Purpose |
|-------|---------|
| `/items` | List |
| `/items/new` | Create |
| `/items/:id` | View |
| `/items/:id/edit` | Edit |

## Project Structure

`src/context/ItemsContext.jsx` — state + CRUD. `src/pages/` — ItemList, ItemDetail, ItemForm. `App.jsx` — router + provider.

## Architectural decisions / trade-offs

- **Context, not Redux:** Enough for this app size.
- **One form for create + edit:** Less duplication.
- **Static JSON, in-memory:** Add API or localStorage for persistence.
- **`window.confirm` for delete:** Minimal; use a modal if needed.
