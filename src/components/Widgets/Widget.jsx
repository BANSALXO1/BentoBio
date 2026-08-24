// Widget is a reusable component.
//
// It receives:
//   - widget: one widget data object
//   - onEdit: function to start editing this widget
//   - onDelete: function to delete this widget
//   - isPreviewMode: true when the Builder is in full preview mode
//
// Based on widget.type, it renders the correct card.
// Each card now has small Edit and Delete buttons.

function Widget({ widget, onEdit, onDelete, isPreviewMode }) {

  // ----- Card CSS classes -----
  // Every card gets three classes, built with a template literal:
  //   preview__card            → the base card style (background, border, padding)
  //   preview__card--{type}    → the look of this widget type
  //   preview__card--{size}    → how much grid space it takes
  //
  // Example for a wide project card:
  //   "preview__card preview__card--project preview__card--wide"
  const cardClass = `preview__card preview__card--${widget.type} preview__card--${widget.size}`;

  // ----- Widget controls (Edit + Delete buttons) -----
  // This JSX is reused inside every card type below.
  //
  // In preview mode we set controls to null, so React renders nothing
  // and the card looks like part of a finished page.
  const controls = isPreviewMode ? null : (
    <div className="widget__controls">
      <button
        className="widget__control-btn"
        onClick={() => onEdit(widget.id)}
      >
        Edit
      </button>
      <button
        className="widget__control-btn widget__control-btn--delete"
        onClick={() => onDelete(widget.id)}
      >
        Delete
      </button>
    </div>
  );

  // ----- About card -----
  if (widget.type === 'about') {
    return (
      <div className={cardClass}>
        {controls}
        <h3 className="preview__card-title">{widget.title}</h3>
        <p className="preview__card-text">{widget.text}</p>
      </div>
    );
  }

  // ----- Social card -----
  // widget.links is an array of small objects: { name, url }
  // Each one becomes a real link that opens in a new tab.
  if (widget.type === 'social') {
    return (
      <div className={cardClass}>
        {controls}
        <h3 className="preview__card-title">{widget.title}</h3>
        <div className="preview__social-links">
          {widget.links.map((link, index) => (
            <a
              className="preview__social-item"
              key={index}
              href={link.url}
              target="_blank"
              rel="noreferrer"
            >
              {link.name} ↗
            </a>
          ))}
        </div>
      </div>
    );
  }

  // ----- Project card -----
  if (widget.type === 'project') {
    return (
      <div className={cardClass}>
        {controls}
        <span className="preview__card-tag">{widget.tag}</span>
        <h3 className="preview__card-title">{widget.title}</h3>
        <p className="preview__card-text">{widget.description}</p>
        <span className="preview__card-link">{widget.linkText}</span>
      </div>
    );
  }

  // ----- Music card -----
  if (widget.type === 'music') {
    return (
      <div className={cardClass}>
        {controls}
        <span className="preview__music-eq" aria-hidden="true">
          <span className="preview__eq-bar" />
          <span className="preview__eq-bar" />
          <span className="preview__eq-bar" />
          <span className="preview__eq-bar" />
        </span>
        <h3 className="preview__card-title">{widget.title}</h3>
        <p className="preview__music-song">{widget.song}</p>
        <p className="preview__music-artist">{widget.artist}</p>
      </div>
    );
  }

  // ----- Image card -----
  // If widget.imageUrl has something in it, show the real picture.
  // If it is an empty string, show the placeholder instead.
  if (widget.type === 'image') {
    return (
      <div className={cardClass}>
        {controls}
        {widget.imageUrl ? (
          <img
            className="preview__image"
            src={widget.imageUrl}
            alt={widget.title}
          />
        ) : (
          <div className="preview__image-placeholder">
            <span className="preview__image-icon">🖼️</span>
            <span className="preview__image-label">{widget.title}</span>
          </div>
        )}
      </div>
    );
  }

  return null;
}

export default Widget;