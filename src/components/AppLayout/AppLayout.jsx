import { Outlet } from 'react-router-dom';
import AppNavigation from '../AppNavigation/AppNavigation';
import { SocialRail } from '../Decor/Decor';
import './AppLayout.css';

function AppLayout() {
  return (
    <div className="app-layout">
      <SocialRail />
      <AppNavigation />
      <main className="app-layout__content">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
