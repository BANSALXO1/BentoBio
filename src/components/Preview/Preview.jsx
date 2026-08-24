import Widget from '../Widgets/Widget';
import './Preview.css';

// Preview is the right panel of the Builder.
// It receives:
//   - profile: live profile data (for the Profile card)
//   - widgets: array of widget objects (for all other cards)
//   - onEditProfile: function that activates the Profile section in the Editor
//   - onEditWidget: function to start editing a widget
//   - onDeleteWidget: function to delete a widget
//   - isPreviewMode: true when the Builder is in full preview mode
//
// Preview passes onEditWidget and onDeleteWidget to each Widget component
// so the Edit/Delete buttons inside each card can call them.
//
// When isPreviewMode is true we hide those buttons, because the user is
// looking at their finished page instead of editing it.
function Preview({
  profile,
  widgets,
  onEditProfile,
  onEditWidget,
  onDeleteWidget,
  isPreviewMode,
}) {
  return (
    <div className="preview">
      <div className="preview__grid">

        {/* ===== Profile card — uses live state from Builder =====
            The Edit Profile button does NOT contain a form.
            It only tells Builder to activate the Profile section
            that already exists in the Editor panel.
            It reuses the same button classes as the widget cards
            so it looks exactly like the Edit/Delete buttons. */}
        <div className="preview__card preview__card--profile">
          {!isPreviewMode && (
            <div className="widget__controls">
              <button className="widget__control-btn" onClick={onEditProfile}>
                Edit Profile
              </button>
            </div>
          )}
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
            isPreviewMode={isPreviewMode}
          />
        ))}

      </div>
    </div>
  );
}

export default Preview;