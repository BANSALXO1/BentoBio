import ProfileForm from './ProfileForm';
import WidgetForm from './WidgetForm';
import './Editor.css';

function Editor({
  profile,
  onProfileChange,
  isEditingProfile,
  onStopEditingProfile,
  onAddWidget,
  editingWidget,
  onUpdateWidget,
  onStopEditing,
}) {
  return (
    <div className="editor">
      <h2 className="editor__title">BentoBio Editor</h2>
      <p className="editor__subtitle">Customize your profile and widgets.</p>

      <section className="editor__section" aria-labelledby="profile-heading">
        <h3 className="editor__section-heading" id="profile-heading">
          <span className="editor__section-icon" aria-hidden="true">👤</span>
          Profile
          {isEditingProfile && (
            <span className="editor__editing-badge">Editing Profile</span>
          )}
        </h3>

        <ProfileForm
          profile={profile}
          onProfileChange={onProfileChange}
          isEditingProfile={isEditingProfile}
          onStopEditingProfile={onStopEditingProfile}
        />
      </section>

      <section className="editor__section" aria-labelledby="widgets-heading">
        <h3 className="editor__section-heading" id="widgets-heading">
          <span className="editor__section-icon" aria-hidden="true">🧩</span>
          Widgets
        </h3>

        <div className="editor__section-card">
          <p className="editor__widget-hint">Add a widget</p>
          <div className="editor__widget-buttons">
            <button className="editor__widget-btn" type="button" onClick={() => onAddWidget('about')}>
              📝 About
            </button>
            <button className="editor__widget-btn" type="button" onClick={() => onAddWidget('social')}>
              🔗 Social
            </button>
            <button className="editor__widget-btn" type="button" onClick={() => onAddWidget('project')}>
              🚀 Project
            </button>
            <button className="editor__widget-btn" type="button" onClick={() => onAddWidget('music')}>
              🎵 Music
            </button>
            <button className="editor__widget-btn" type="button" onClick={() => onAddWidget('image')}>
              🖼️ Image
            </button>
          </div>
        </div>
      </section>

      {editingWidget && (
        <section className="editor__section" aria-labelledby="widget-editor-heading">
          <h3 className="editor__section-heading" id="widget-editor-heading">
            <span className="editor__section-icon" aria-hidden="true">✏️</span>
            Edit Widget
          </h3>
          <WidgetForm
            widget={editingWidget}
            onUpdateWidget={onUpdateWidget}
            onStopEditing={onStopEditing}
          />
        </section>
      )}
    </div>
  );
}

export default Editor;
