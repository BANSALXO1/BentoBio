import Widget from '../Widgets/Widget';
import './Preview.css';

// Right panel of the Builder — profile card plus the widget grid.
// Edit/Delete buttons are hidden in preview mode.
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

        {/* Edit Profile only highlights the Profile section in the
            Editor, the form itself lives over there */}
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