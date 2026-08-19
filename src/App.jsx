import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Builder from './pages/Builder';
import NotFound from './pages/NotFound';
import './index.css';

// App defines all the routes for BentoBio.
//
// Instead of using useState to switch pages manually,
// we now let React Router handle it based on the URL:
//
//   /         → shows the Home page
//   /builder  → shows the Builder page
//   *         → shows the 404 page (any URL that doesn't match above)
//
// No props are needed for navigation anymore.
// Each page uses <Link> to navigate to other pages.
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/builder" element={<Builder />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
