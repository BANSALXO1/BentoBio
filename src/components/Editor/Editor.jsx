import './Editor.css';

// Editor is the left panel of the Builder.
// It receives these props from Builder:
//   - profile: current profile data
//   - onProfileChange: function to update profile
//   - onAddWidget: function to add a new widget
//   - editingWidget: the widget currently being edited (undefined = none)
//   - onUpdateWidget: function to update one field of one widget
//   - onStopEditing: function to stop editing the current widget
function Editor({
  profile,
  onProfileChange,
  onAddWidget,
  editingWidget,
  onUpdateWidget,
  onStopEditing,
}) {
  return (
    <div className="editor">
      <h2 className="editor__title">BentoBio Editor</h2>
      <p className="editor__subtitle">Customize your profile and widgets.</p>

      {/* ===== Profile section ===== */}
      <div className="editor__section">
        <h3 className="editor__section-heading">
          <span className="editor__section-icon">👤</span>
          Profile
        </h3>

        <div className="editor__section-card">
          <div className="editor__field">
            <label className="editor__label" htmlFor="profile-name">
              Name
            </label>
            <input
              id="profile-name"
              className="editor__input"
              type="text"
              value={profile.name}
              onChange={(event) =>
                onProfileChange({
                  ...profile,
                  name: event.target.value,
                })
              }
            />
          </div>

          <div className="editor__field">
            <label className="editor__label" htmlFor="profile-role">
              Role
            </label>
            <input
              id="profile-role"
              className="editor__input"
              type="text"
              value={profile.role}
              onChange={(event) =>
                onProfileChange({
                  ...profile,
                  role: event.target.value,
                })
              }
            />
          </div>

          <div className="editor__field">
            <label className="editor__label" htmlFor="profile-bio">
              Bio
            </label>
            <textarea
              id="profile-bio"
              className="editor__textarea"
              value={profile.bio}
              rows={3}
              onChange={(event) =>
                onProfileChange({
                  ...profile,
                  bio: event.target.value,
                })
              }
            />
          </div>

          <div className="editor__field">
            <label className="editor__label" htmlFor="profile-initials">
              Avatar initials
            </label>
            <input
              id="profile-initials"
              className="editor__input editor__input--small"
              type="text"
              value={profile.initials}
              maxLength={3}
              onChange={(event) =>
                onProfileChange({
                  ...profile,
                  initials: event.target.value,
                })
              }
            />
          </div>
        </div>
      </div>

      {/* ===== Widgets section — Add Widget buttons ===== */}
      <div className="editor__section">
        <h3 className="editor__section-heading">
          <span className="editor__section-icon">🧩</span>
          Widgets
        </h3>

        <div className="editor__section-card">
          <p className="editor__widget-hint">Add a widget</p>

          <div className="editor__widget-buttons">
            <button
              className="editor__widget-btn"
              onClick={() => onAddWidget('about')}
            >
              📝 About
            </button>
            <button
              className="editor__widget-btn"
              onClick={() => onAddWidget('social')}
            >
              🔗 Social
            </button>
            <button
              className="editor__widget-btn"
              onClick={() => onAddWidget('project')}
            >
              🚀 Project
            </button>
            <button
              className="editor__widget-btn"
              onClick={() => onAddWidget('music')}
            >
              🎵 Music
            </button>
            <button
              className="editor__widget-btn"
              onClick={() => onAddWidget('image')}
            >
              🖼️ Image
            </button>
          </div>
        </div>
      </div>

      {/* ===== Edit Widget section =====
          This section only appears when a widget is selected for editing.
          editingWidget is undefined when no widget is being edited.
          When the user clicks Edit on a widget card, Builder sets editingWidgetId,
          finds the matching widget, and passes it here as editingWidget. */}
      {editingWidget !== undefined && (
        <div className="editor__section">
          <h3 className="editor__section-heading">
            <span className="editor__section-icon">✏️</span>
            Edit Widget
          </h3>

          <div className="editor__section-card">
            <p className="editor__edit-type">
              Type: <strong>{editingWidget.type}</strong>
            </p>

            {/* ----- About fields ----- */}
            {editingWidget.type === 'about' && (
              <>
                <div className="editor__field">
                  <label className="editor__label">Title</label>
                  <input
                    className="editor__input"
                    type="text"
                    value={editingWidget.title}
                    onChange={(event) =>
                      onUpdateWidget(editingWidget.id, 'title', event.target.value)
                    }
                  />
                </div>
                <div className="editor__field">
                  <label className="editor__label">Text</label>
                  <textarea
                    className="editor__textarea"
                    value={editingWidget.text}
                    rows={3}
                    onChange={(event) =>
                      onUpdateWidget(editingWidget.id, 'text', event.target.value)
                    }
                  />
                </div>
              </>
            )}

            {/* ----- Social fields ----- */}
            {editingWidget.type === 'social' && (
              <div className="editor__field">
                <label className="editor__label">Title</label>
                <input
                  className="editor__input"
                  type="text"
                  value={editingWidget.title}
                  onChange={(event) =>
                    onUpdateWidget(editingWidget.id, 'title', event.target.value)
                  }
                />
              </div>
            )}

            {/* ----- Project fields ----- */}
            {editingWidget.type === 'project' && (
              <>
                <div className="editor__field">
                  <label className="editor__label">Tag</label>
                  <input
                    className="editor__input"
                    type="text"
                    value={editingWidget.tag}
                    onChange={(event) =>
                      onUpdateWidget(editingWidget.id, 'tag', event.target.value)
                    }
                  />
                </div>
                <div className="editor__field">
                  <label className="editor__label">Title</label>
                  <input
                    className="editor__input"
                    type="text"
                    value={editingWidget.title}
                    onChange={(event) =>
                      onUpdateWidget(editingWidget.id, 'title', event.target.value)
                    }
                  />
                </div>
                <div className="editor__field">
                  <label className="editor__label">Description</label>
                  <textarea
                    className="editor__textarea"
                    value={editingWidget.description}
                    rows={3}
                    onChange={(event) =>
                      onUpdateWidget(editingWidget.id, 'description', event.target.value)
                    }
                  />
                </div>
                <div className="editor__field">
                  <label className="editor__label">Link text</label>
                  <input
                    className="editor__input"
                    type="text"
                    value={editingWidget.linkText}
                    onChange={(event) =>
                      onUpdateWidget(editingWidget.id, 'linkText', event.target.value)
                    }
                  />
                </div>
              </>
            )}

            {/* ----- Music fields ----- */}
            {editingWidget.type === 'music' && (
              <>
                <div className="editor__field">
                  <label className="editor__label">Title</label>
                  <input
                    className="editor__input"
                    type="text"
                    value={editingWidget.title}
                    onChange={(event) =>
                      onUpdateWidget(editingWidget.id, 'title', event.target.value)
                    }
                  />
                </div>
                <div className="editor__field">
                  <label className="editor__label">Song</label>
                  <input
                    className="editor__input"
                    type="text"
                    value={editingWidget.song}
                    onChange={(event) =>
                      onUpdateWidget(editingWidget.id, 'song', event.target.value)
                    }
                  />
                </div>
                <div className="editor__field">
                  <label className="editor__label">Artist</label>
                  <input
                    className="editor__input"
                    type="text"
                    value={editingWidget.artist}
                    onChange={(event) =>
                      onUpdateWidget(editingWidget.id, 'artist', event.target.value)
                    }
                  />
                </div>
              </>
            )}

            {/* ----- Image fields ----- */}
            {editingWidget.type === 'image' && (
              <div className="editor__field">
                <label className="editor__label">Title</label>
                <input
                  className="editor__input"
                  type="text"
                  value={editingWidget.title}
                  onChange={(event) =>
                    onUpdateWidget(editingWidget.id, 'title', event.target.value)
                  }
                />
              </div>
            )}

            {/* Stop Editing button */}
            <button
              className="editor__stop-editing-btn"
              onClick={onStopEditing}
            >
              Stop Editing
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Editor;
