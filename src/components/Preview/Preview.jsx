import Widget from '../Widgets/Widget';
import './Preview.css';

// Preview is the right panel of the Builder.
// It receives:
//   - profile: live profile data (for the Profile card)
//   - widgets: array of widget objects (for all other cards)
//   - onEditWidget: function to start editing a widget
//   - onDeleteWidget: function to delete a widget
//
// Preview passes onEditWidget and onDeleteWidget to each Widget component
// so the Edit/Delete buttons inside each card can call them.
function Preview({ profile, widgets, onEditWidget, onDeleteWidget }) {
  return (
    <div className="preview">
      <div className="preview__grid">

        {/* ===== Profile card — uses live state from Builder ===== */}
        <div className="preview__card preview__card--profile">
          <div className="preview__avatar">{profile.initials}</div>
          <h2 className="preview__name">{profile.name}</h2>
          <p className="preview__role">{profile.role}</p>
          <p className="preview__bio">{profile.bio}</p>
        </div>

        {/* ===== Widget cards ===== */}
        {widgets.map((widget) => (
          <Widget
            key={widget.id}
            widget={widget}
            onEdit={onEditWidget}
            onDelete={onDeleteWidget}
          />
        ))}

      </div>
    </div>
  );
}

export default Preview;
