import Icon from '../Icon/Icon';

// Renders one card. widget.type decides which layout gets returned.
function Widget({ widget, onEdit, onDelete, isPreviewMode, isEditing = false }) {
  const cardClass = [
    'preview__card',
    `preview__card--${widget.type}`,
    `preview__card--${widget.size}`,
    isEditing && 'preview__card--editing',
  ]
    .filter(Boolean)
    .join(' ');

  const controls = isPreviewMode ? null : (
    <div className="widget__controls">
      <button
        className={isEditing ? 'widget__control-btn widget__control-btn--active' : 'widget__control-btn'}
        type="button"
        onClick={() => onEdit(widget.id)}
      >
        {isEditing ? 'Editing' : 'Edit'}
      </button>
      <button
        className="widget__control-btn widget__control-btn--delete"
        type="button"
        onClick={() => onDelete(widget.id)}
      >
        Delete
      </button>
    </div>
  );

  if (widget.type === 'about') {
    return (
      <div className={cardClass}>
        {controls}
        <h3 className="preview__card-title">{widget.title}</h3>
        <p className="preview__card-text">{widget.text}</p>
      </div>
    );
  }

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
              <span>{link.name}</span>
              <Icon name="arrowUpRight" size={13} />
            </a>
          ))}
        </div>
      </div>
    );
  }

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
            <span className="preview__image-icon" aria-hidden="true">
              <Icon name="image" size={26} />
            </span>
            <span className="preview__image-label">{widget.title}</span>
          </div>
        )}
      </div>
    );
  }

  return null;
}

export default Widget;
