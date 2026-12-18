import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeading, SectionHeading } from '../components/Decor/Decor';
import FormField from '../components/FormControls/FormField';
import Icon from '../components/Icon/Icon';
import SelectInput from '../components/FormControls/SelectInput';
import TextInput from '../components/FormControls/TextInput';
import useBento from '../hooks/useBento';
import './Widgets.css';

const widgetTypes = [
  { id: 'all', label: 'All types' },
  { id: 'about', label: 'About' },
  { id: 'social', label: 'Social' },
  { id: 'project', label: 'Project' },
  { id: 'music', label: 'Music' },
  { id: 'image', label: 'Image' },
];

const sortOptions = [
  { id: 'position', label: 'Original order' },
  { id: 'title', label: 'Name A–Z' },
  { id: 'type', label: 'Type A–Z' },
  { id: 'size', label: 'Smallest card first' },
];

const sizeRank = { small: 1, medium: 2, wide: 3, tall: 4 };

function getWidgetSearchText(widget) {
  const socialLinks = widget.links?.flatMap((link) => [link.name, link.url]) ?? [];

  return [
    widget.type,
    widget.title,
    widget.tag,
    widget.text,
    widget.description,
    widget.linkText,
    widget.song,
    widget.artist,
    widget.imageUrl,
    ...socialLinks,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

function getWidgetSummary(widget) {
  if (widget.type === 'about') {
    return widget.text;
  }

  if (widget.type === 'social') {
    return `${widget.links.length} social ${widget.links.length === 1 ? 'link' : 'links'} ready to share.`;
  }

  if (widget.type === 'project') {
    return widget.description;
  }

  if (widget.type === 'music') {
    return `${widget.song} — ${widget.artist}`;
  }

  return widget.imageUrl ? 'Custom image configured.' : 'Using the image placeholder.';
}

function Widgets() {
  const { widgets } = useBento();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('position');

  const visibleWidgets = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredWidgets = widgets.filter((widget) => {
      const matchesType = selectedType === 'all' || widget.type === selectedType;
      const matchesSearch = !normalizedQuery || getWidgetSearchText(widget).includes(normalizedQuery);

      return matchesType && matchesSearch;
    });

    if (sortBy === 'position') {
      return filteredWidgets;
    }

    return [...filteredWidgets].sort((firstWidget, secondWidget) => {
      if (sortBy === 'title') {
        return firstWidget.title.localeCompare(secondWidget.title);
      }

      if (sortBy === 'type') {
        return firstWidget.type.localeCompare(secondWidget.type)
          || firstWidget.title.localeCompare(secondWidget.title);
      }

      return sizeRank[firstWidget.size] - sizeRank[secondWidget.size]
        || firstWidget.title.localeCompare(secondWidget.title);
    });
  }, [searchQuery, selectedType, sortBy, widgets]);

  const hasActiveControls = searchQuery || selectedType !== 'all' || sortBy !== 'position';

  function clearControls() {
    setSearchQuery('');
    setSelectedType('all');
    setSortBy('position');
  }

  return (
    <section className="widgets-page">
      <div className="widgets-page__top">
        <PageHeading
          slug="widgets"
          description="Search the cards you have added, narrow them by type, and switch list order without altering your Bento grid."
        />
        <Link to="/builder" className="widgets-page__builder-link">
          Open Builder &lt;~&gt;
        </Link>
      </div>

      <section className="widgets-page__controls" aria-label="Search and filter widgets">
        <div className="widgets-page__search">
          <FormField id="widget-search" label="Search widgets">
            <TextInput
              id="widget-search"
              type="search"
              placeholder="Search names, text, songs, or links"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </FormField>
        </div>

        <div className="widgets-page__selects">
          <FormField id="widget-filter" label="Type">
            <SelectInput
              id="widget-filter"
              value={selectedType}
              onChange={(event) => setSelectedType(event.target.value)}
            >
              {widgetTypes.map((type) => (
                <option key={type.id} value={type.id}>{type.label}</option>
              ))}
            </SelectInput>
          </FormField>

          <FormField id="widget-sort" label="Sort by">
            <SelectInput
              id="widget-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>{option.label}</option>
              ))}
            </SelectInput>
          </FormField>
        </div>

        {hasActiveControls && (
          <button className="widgets-page__clear" type="button" onClick={clearControls}>
            Clear controls
          </button>
        )}
      </section>

      <SectionHeading title="cards" />

      <div className="widgets-page__results-bar" aria-live="polite">
        <p>
          Showing <strong>{visibleWidgets.length}</strong> of <strong>{widgets.length}</strong>{' '}
          {widgets.length === 1 ? 'widget' : 'widgets'}
        </p>
        {hasActiveControls && <span>[filtered]</span>}
      </div>

      {visibleWidgets.length ? (
        <div className="widgets-page__list">
          {visibleWidgets.map((widget) => (
            <article className="widget-row" key={widget.id}>
              <div className="widget-row__head">
                <span className="widget-row__type">
                  <Icon name={widget.type} size={15} />
                  <span>{widget.type}</span>
                </span>
                <span className="widget-row__size">size:{widget.size}</span>
              </div>
              <div className="widget-row__body">
                <h2>{widget.title}</h2>
                <p>{getWidgetSummary(widget)}</p>
                <Link to="/builder" className="widget-row__action">
                  Edit in Builder &lt;~&gt;
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="widgets-page__empty" aria-labelledby="empty-widgets-heading">
          <span className="widgets-page__empty-icon" aria-hidden="true">
            <Icon name="search" size={28} />
          </span>
          <h2 id="empty-widgets-heading">No widgets match those controls.</h2>
          <p>Try a different term, type, or sort order.</p>
          <button className="widgets-page__clear widgets-page__clear--empty" type="button" onClick={clearControls}>
            Clear controls
          </button>
        </section>
      )}
    </section>
  );
}

export default Widgets;
