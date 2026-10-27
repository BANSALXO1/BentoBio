import { useState } from 'react';
import { Link } from 'react-router-dom';
import Tabs from '../components/Tabs/Tabs';
import useBento from '../hooks/useBento';
import './Settings.css';

const settingsTabs = [
  { id: 'profile', label: 'Profile' },
  { id: 'appearance', label: 'Appearance' },
  { id: 'publishing', label: 'Publishing' },
];

function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const { profile, isDirty, saveStatus } = useBento();

  return (
    <section className="settings">
      <header className="settings__header">
        <p className="settings__eyebrow">Workspace preferences</p>
        <h1>Settings that keep your BentoBio workspace organized.</h1>
        <p>
          Switch between preferences without leaving the page. The selected tab
          is local UI state; your profile and publishing status are shared app data.
        </p>
      </header>

      <div className="settings__tabs-wrap">
        <Tabs
          activeTab={activeTab}
          ariaLabel="Workspace preferences"
          idPrefix="settings"
          onChange={setActiveTab}
          tabs={settingsTabs}
        />
      </div>

      {activeTab === 'profile' && (
        <section
          className="settings__tabpanel"
          id="settings-panel-profile"
          role="tabpanel"
          tabIndex="0"
          aria-labelledby="settings-tab-profile"
        >
          <article className="settings__card settings__card--featured">
            <span className="settings__card-icon" aria-hidden="true">👤</span>
            <div>
              <h2>{profile.name || 'Your profile'}</h2>
              <p>{profile.role || 'Add a role in the profile editor.'}</p>
              <p>Profile details are shared across the Builder and Dashboard.</p>
              <Link to="/builder" className="settings__link">Open profile editor →</Link>
            </div>
          </article>
        </section>
      )}

      {activeTab === 'appearance' && (
        <section
          className="settings__tabpanel"
          id="settings-panel-appearance"
          role="tabpanel"
          tabIndex="0"
          aria-labelledby="settings-tab-appearance"
        >
          <article className="settings__card">
            <span className="settings__card-icon" aria-hidden="true">🎨</span>
            <div>
              <h2>Appearance foundation</h2>
              <p>
                BentoBio currently uses one focused dark theme. Color and layout
                preferences can be added here later without changing navigation.
              </p>
            </div>
          </article>
        </section>
      )}

      {activeTab === 'publishing' && (
        <section
          className="settings__tabpanel"
          id="settings-panel-publishing"
          role="tabpanel"
          tabIndex="0"
          aria-labelledby="settings-tab-publishing"
        >
          <article className="settings__card">
            <span className="settings__card-icon" aria-hidden="true">⚙️</span>
            <div>
              <h2>Browser workspace save</h2>
              <p>
                {isDirty
                  ? 'You have unsaved changes. Open Builder to save them.'
                  : saveStatus === 'success'
                    ? 'Your latest workspace changes are saved in this browser.'
                    : 'Use Builder to save your workspace in this browser.'}
              </p>
              <Link to="/builder" className="settings__link">Open Builder →</Link>
            </div>
          </article>
        </section>
      )}
    </section>
  );
}

export default Settings;
