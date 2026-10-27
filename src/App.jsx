import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import AppLayout from './components/AppLayout/AppLayout';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Builder from './pages/Builder';
import NotFound from './pages/NotFound';
import Settings from './pages/Settings';
import Templates from './pages/Templates';
import ToastViewport from './components/Toast/ToastViewport';
import Widgets from './pages/Widgets';
import useBento from './hooks/useBento';
import './App.css';

function App() {
  const { loadStatus, loadError, loadBento, continueWithStarterData } = useBento();

  useEffect(() => {
    if (loadStatus === 'idle') {
      loadBento();
    }
  }, [loadStatus, loadBento]);

  if (loadStatus === 'idle' || loadStatus === 'loading') {
    return (
      <main className="app-state" aria-live="polite">
        <section className="app-state__card" role="status">
          <div className="app-state__spinner" aria-hidden="true" />
          <p className="app-state__eyebrow">BentoBio workspace</p>
          <h1 className="app-state__title">Loading your personal space</h1>
          <p className="app-state__message">Getting your saved profile and widgets ready.</p>
        </section>
      </main>
    );
  }

  if (loadStatus === 'error') {
    return (
      <main className="app-state">
        <section className="app-state__card" role="alert">
          <p className="app-state__eyebrow">Workspace unavailable</p>
          <h1 className="app-state__title">We could not load your saved Bento.</h1>
          <p className="app-state__message">{loadError}</p>
          <div className="app-state__actions">
            <button className="app-state__button app-state__button--primary" onClick={loadBento}>
              Try again
            </button>
            <button className="app-state__button" onClick={continueWithStarterData}>
              Use starter data
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/widgets" element={<Widgets />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ToastViewport />
    </>
  );
}

export default App;
