// Widget is a reusable component.
//
// It receives:
//   - widget: one widget data object
//   - onEdit: function to start editing this widget
//   - onDelete: function to delete this widget
//
// Based on widget.type, it renders the correct card.
// Each card now has small Edit and Delete buttons.

function Widget({ widget, onEdit, onDelete }) {

  // ----- Widget controls (Edit + Delete buttons) -----
  // This JSX is reused inside every card type below.
  const controls = (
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
      <div className="preview__card preview__card--about">
        {controls}
        <h3 className="preview__card-title">{widget.title}</h3>
        <p className="preview__card-text">{widget.text}</p>
      </div>
    );
  }

  // ----- Social card -----
  if (widget.type === 'social') {
    return (
      <div className="preview__card preview__card--social">
        {controls}
        <h3 className="preview__card-title">{widget.title}</h3>
        <div className="preview__social-links">
          {widget.links.map((linkName) => (
            <span className="preview__social-item" key={linkName}>
              {linkName} ↗
            </span>
          ))}
        </div>
      </div>
    );
  }

  // ----- Project card -----
  if (widget.type === 'project') {
    return (
      <div className="preview__card preview__card--project">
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
      <div className="preview__card preview__card--music">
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
  if (widget.type === 'image') {
    return (
      <div className="preview__card preview__card--image">
        {controls}
        <div className="preview__image-placeholder">
          <span className="preview__image-icon">🖼️</span>
          <span className="preview__image-label">{widget.title}</span>
        </div>
      </div>
    );
  }

  return null;
}

export default Widget;
