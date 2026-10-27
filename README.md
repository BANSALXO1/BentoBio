# BentoBio

BentoBio is a **Link-in-Bio and Personal Portfolio Website Builder** inspired by Bento-style layouts.

Build a beautiful, grid-based personal page with a live preview — all in your browser.

## Features

- 🏠 Landing page with animated hero section
- ✏️ Personal profile editor (name, role, bio, avatar)
- 👁️ Live portfolio preview — changes appear instantly
- 🧩 Add widgets (About, Social, Project, Music, Image)
- ✏️ Validated profile and type-specific widget forms
- 💾 Browser-based async load/save states with error recovery
- 🗑️ Confirmed widget deletion with toast feedback
- 📐 Bento-style CSS Grid layout
- 🔗 Multi-page React Router workspace
- 🗂️ Dashboard, template, settings, and searchable widget-management pages
- 🔎 Search, filter, and sort widgets without changing page layout
- 🧠 React Context API shared state with clear global/local state separation
- 🚫 Custom 404 page
- 📱 Responsive design

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- JavaScript
- JSX
- CSS
- [ESLint](https://eslint.org/)
- [React Router](https://reactrouter.com/)
- React Context API
- [Redux Toolkit](https://redux-toolkit.js.org/) with React Redux

## Getting Started

Clone the repository:

```bash
git clone https://github.com/BANSALXO1/BentoBio.git
cd BentoBio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`.

## Current Routes

| Route | Page |
|-------|------|
| `/` | Home — landing page |
| `/dashboard` | Dashboard — workspace overview |
| `/builder` | Builder — editor + live preview and save status |
| `/widgets` | Widgets — search, filter, and sort workspace cards |
| `/templates` | Templates — layout directions |
| `/settings` | Settings — tabbed workspace preferences |
| `*` | 404 — page not found |

## Project Structure

```
src/
├── components/
│   ├── AppLayout/     # Shared workspace layout
│   ├── AppNavigation/ # Responsive workspace navigation
│   ├── Editor/        # Profile and widget forms
│   ├── FormControls/  # Reusable fields and controls
│   ├── Modal/         # Accessible confirmation dialog
│   ├── Preview/       # Bento grid with live preview
│   ├── Toast/         # Notification viewport
│   └── Widgets/       # Widget renderer by type
│
├── data/
│   └── widgets.js     # Initial widget data array
│
├── hooks/
│   ├── useBento.js          # Read shared Bento workspace context
│   ├── useFormValidation.js # Reusable form validation logic
├── context/
│   ├── BentoContext.jsx     # Shared profile, widget, loading, and save state
│   └── bentoContext.js      # Bento context object
├── redux/
│   ├── store.js             # Redux Toolkit store configuration
│   └── toastSlice.js        # Global toast actions and state
├── services/
│   └── bentoService.js # Async browser-storage service
├── utils/
│   └── validation.js
│
├── pages/
│   ├── Home.jsx
│   ├── Dashboard.jsx
│   ├── Builder.jsx
│   ├── Widgets.jsx
│   ├── Templates.jsx
│   ├── Settings.jsx
│   └── NotFound.jsx
│
├── App.jsx            # Routes and app-level async states
├── main.jsx           # App entry point
└── index.css          # Global CSS variables and base styles
```

## Project Status

Phase 2 is complete: the project includes multi-page SPA navigation, React Context API workspace state, Redux Toolkit notification state, local async persistence, reusable forms and validation, interaction patterns, and widget search/filter/sort.
