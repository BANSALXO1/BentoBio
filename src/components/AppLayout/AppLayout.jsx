import { Outlet } from 'react-router-dom';
import AppNavigation from '../AppNavigation/AppNavigation';
import './AppLayout.css';

function AppLayout() {
  return (
    <div className="app-layout">
      <AppNavigation />
      <main className="app-layout__content">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
