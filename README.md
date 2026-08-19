# BentoBio

BentoBio is a **Link-in-Bio and Personal Portfolio Website Builder** inspired by Bento-style layouts.

Build a beautiful, grid-based personal page with a live preview — all in your browser.

## Features

- 🏠 Landing page with animated hero section
- ✏️ Personal profile editor (name, role, bio, avatar)
- 👁️ Live portfolio preview — changes appear instantly
- 🧩 Add widgets (About, Social, Project, Music, Image)
- ✏️ Edit widgets inline with type-specific fields
- 🗑️ Delete widgets
- 📐 Bento-style CSS Grid layout
- 🔗 React Router with clean URL routing
- 🚫 Custom 404 page
- 📱 Responsive design

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- JavaScript
- JSX
- CSS
- [ESLint](https://eslint.org/)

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
| `/builder` | Builder — editor + live preview |
| `*` | 404 — page not found |

## Project Structure

```
src/
├── components/
│   ├── Editor/        # Left panel — profile form + add/edit widgets
│   ├── Preview/       # Right panel — Bento grid with live preview
│   └── Widgets/       # Reusable Widget component (renders by type)
│
├── data/
│   └── widgets.js     # Initial widget data array
│
├── pages/
│   ├── Home.jsx       # Landing page
│   ├── Builder.jsx    # Main workspace (owns profile + widget state)
│   └── NotFound.jsx   # 404 page
│
├── App.jsx            # React Router setup
├── main.jsx           # App entry point
└── index.css          # Global CSS variables and base styles
```

## Project Status

The core builder workflow through widget CRUD (Create, Read, Update, Delete) is implemented. More features will be added progressively.
