import './Tabs.css';

function Tabs({ activeTab, ariaLabel, idPrefix, onChange, tabs }) {
  function focusTab(tabId) {
    window.setTimeout(() => {
      document.getElementById(`${idPrefix}-tab-${tabId}`)?.focus();
    }, 0);
  }

  function handleKeyDown(event, currentIndex) {
    let nextIndex = currentIndex;

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    onChange(tabs[nextIndex].id);
    focusTab(tabs[nextIndex].id);
  }

  return (
    <div className="tabs" role="tablist" aria-label={ariaLabel}>
      {tabs.map((tab, index) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            className={isActive ? 'tabs__tab tabs__tab--active' : 'tabs__tab'}
            id={`${idPrefix}-tab-${tab.id}`}
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`${idPrefix}-panel-${tab.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
