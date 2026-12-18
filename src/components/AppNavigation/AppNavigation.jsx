import { Link, NavLink } from 'react-router-dom';
import DropdownMenu from '../DropdownMenu/DropdownMenu';
import Icon from '../Icon/Icon';
import useBento from '../../hooks/useBento';
import './AppNavigation.css';

const navigationItems = [
  { to: '/dashboard', label: 'dashboard' },
  { to: '/builder', label: 'builder' },
  { to: '/widgets', label: 'widgets' },
  { to: '/templates', label: 'templates' },
  { to: '/settings', label: 'settings' },
];

function AppNavigation() {
  const { profile } = useBento();
  const accountItems = [
    { to: '/dashboard', label: '#dashboard' },
    { to: '/builder', label: '#edit-profile' },
    { to: '/widgets', label: '#manage-widgets' },
    { to: '/settings', label: '#preferences' },
  ];

  return (
    <header className="app-navigation">
      <div className="app-navigation__inner">
        <Link to="/" className="app-navigation__brand" aria-label="BentoBio home">
          <span className="app-navigation__brand-icon" aria-hidden="true">
            <Icon name="logo" size={16} />
          </span>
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
                <span className="app-navigation__hash" aria-hidden="true">#</span>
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
