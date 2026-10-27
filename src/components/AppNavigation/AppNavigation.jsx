import { Link, NavLink } from 'react-router-dom';
import DropdownMenu from '../DropdownMenu/DropdownMenu';
import useBento from '../../hooks/useBento';
import './AppNavigation.css';

const navigationItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/builder', label: 'Builder' },
  { to: '/widgets', label: 'Widgets' },
  { to: '/templates', label: 'Templates' },
  { to: '/settings', label: 'Settings' },
];

function AppNavigation() {
  const { profile } = useBento();
  const accountItems = [
    { to: '/dashboard', label: 'Workspace dashboard' },
    { to: '/builder', label: 'Edit profile' },
    { to: '/widgets', label: 'Manage widgets' },
    { to: '/settings', label: 'Preferences' },
  ];

  return (
    <header className="app-navigation">
      <div className="app-navigation__inner">
        <Link to="/" className="app-navigation__brand" aria-label="BentoBio home">
          <span className="app-navigation__brand-icon" aria-hidden="true">⬡</span>
          <span className="app-navigation__brand-name">BentoBio</span>
        </Link>

        <div className="app-navigation__actions">
          <nav className="app-navigation__links" aria-label="Main navigation">
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive
                    ? 'app-navigation__link app-navigation__link--active'
                    : 'app-navigation__link'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <DropdownMenu
            triggerLabel={`Open ${profile.name || 'account'} menu`}
            triggerContent={
              <>
                <span className="app-navigation__avatar" aria-hidden="true">
                  {profile.initials || 'BB'}
                </span>
                <span className="app-navigation__account-label">Account</span>
              </>
            }
            items={accountItems}
          />
        </div>
      </div>
    </header>
  );
}

export default AppNavigation;
