import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeading } from '../components/Decor/Decor';
import Icon from '../components/Icon/Icon';
import Tabs from '../components/Tabs/Tabs';
import useBento from '../hooks/useBento';
import './Settings.css';

const settingsTabs = [
  { id: 'profile', label: '#profile' },
  { id: 'appearance', label: '#appearance' },
  { id: 'publishing', label: '#publishing' },
];

function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const { profile, isDirty, saveStatus } = useBento();

  return (
    <section className="settings">
      <PageHeading
        slug="settings"
        description="Switch between workspace preferences without leaving the page. Tab selection is local UI state; profile and save status come from shared app context."
      />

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
            <div className="settings__card-head">
              <Icon name="user" size={16} />
              <span>Active Profile</span>
            </div>
            <div className="settings__card-body">
              <h2>{profile.name || 'Your profile'}</h2>
              <p>{profile.role || 'Add a role in the profile editor.'}</p>
              <p>Profile details are shared across the Builder and Dashboard.</p>
              <Link to="/builder" className="settings__link">
                Open profile editor &lt;~&gt;
              </Link>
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
            <div className="settings__card-head">
              <Icon name="palette" size={16} />
              <span>Theme &amp; Typography</span>
            </div>
            <div className="settings__card-body">
              <h2>Editorial Dark Wireframe</h2>
              <p>
                BentoBio uses a #282C33 slate canvas, #C778DD orchid accents, sharp 1px
                #ABB2BF borders, and Fira Code monospace typography.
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
            <div className="settings__card-head">
              <Icon name="settings" size={16} />
              <span>Browser Storage</span>
            </div>
            <div className="settings__card-body">
              <h2>Local workspace persistence</h2>
              <p>
                {isDirty
                  ? 'You have unsaved changes. Open Builder to save them.'
                  : saveStatus === 'success'
                    ? 'Your latest workspace changes are saved in this browser.'
                    : 'Use Builder to save your workspace in this browser.'}
              </p>
              <Link to="/builder" className="settings__link">
                Open Builder &lt;~&gt;
              </Link>
            </div>
          </article>
        </section>
      )}
    </section>
  );
}

export default Settings;
