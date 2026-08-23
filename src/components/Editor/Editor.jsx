import './Editor.css';

// Editor is the left panel of the Builder.
// It receives these props from Builder:
//   - profile: current profile data
//   - onProfileChange: function to update profile
//   - isEditingProfile: true when the Profile section is active
//   - onStopEditingProfile: function to turn that flag back off
//   - onAddWidget: function to add a new widget
//   - editingWidget: the widget currently being edited (undefined = none)
//   - onUpdateWidget: function to update one field of one widget
//   - onStopEditing: function to stop editing the current widget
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
  // ----- Social link helpers -----
  // Social links live INSIDE the widget object, as widget.links.
  // Each helper builds a NEW links array and hands it to Builder
  // through the same onUpdateWidget() function the other fields use.
  // This is the same idea as the profile inputs below, which build a
  // new profile object and pass it to onProfileChange().
  function updateSocialLink(index, field, value) {
    const newLinks = editingWidget.links.map((link, i) => {
      if (i === index) {
        return {
          ...link,
          [field]: value,
        };
      }
      return link;
    });

    onUpdateWidget(editingWidget.id, 'links', newLinks);
  }

  function addSocialLink() {
    const newLinks = [
      ...editingWidget.links,
      {
        name: 'New Link',
        url: 'https://',
      },
    ];

    onUpdateWidget(editingWidget.id, 'links', newLinks);
  }

  function removeSocialLink(index) {
    const newLinks = editingWidget.links.filter((link, i) => i !== index);

    onUpdateWidget(editingWidget.id, 'links', newLinks);
  }

  return (
    <div className="editor">
      <h2 className="editor__title">BentoBio Editor</h2>
      <p className="editor__subtitle">Customize your profile and widgets.</p>

      {/* ===== Profile section =====
          The inputs never move. When isEditingProfile is true we only
          add a badge and highlight the card, so the user can see that
          the "Edit Profile" button on the Profile card did something. */}
      <div className="editor__section">
        <h3 className="editor__section-heading">
          <span className="editor__section-icon">👤</span>
          Profile
          {isEditingProfile && (
            <span className="editor__editing-badge">Editing Profile</span>
          )}
        </h3>

        <div
          className={
            isEditingProfile
              ? 'editor__section-card editor__section-card--active'
              : 'editor__section-card'
          }
        >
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

          {/* Turns the highlight back off. The inputs above keep working
              whether the Profile section is highlighted or not. */}
          {isEditingProfile && (
            <button
              className="editor__stop-editing-btn"
              onClick={onStopEditingProfile}
            >
              Done Editing Profile
            </button>
          )}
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

            {/* ----- Size (every widget type has a size) -----
                Changing the size calls the SAME onUpdateWidget function
                the other fields use, with the field name 'size'.
                Builder updates the widgets state, Preview re-renders,
                and Widget gets a new size CSS class. */}
            <div className="editor__field">
              <label className="editor__label" htmlFor="widget-size">
                Size
              </label>
              <select
                id="widget-size"
                className="editor__select"
                value={editingWidget.size}
                onChange={(event) =>
                  onUpdateWidget(editingWidget.id, 'size', event.target.value)
                }
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="wide">Wide</option>
                <option value="tall">Tall</option>
              </select>
            </div>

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

                {/* Each link in editingWidget.links gets its own small
                    block with a name input, a URL input and a Remove button. */}
                <div className="editor__field">
                  <label className="editor__label">Social Links</label>

                  {editingWidget.links.map((link, index) => (
                    <div className="editor__link-row" key={index}>
                      <div className="editor__link-row-head">
                        <span className="editor__link-row-name">
                          {link.name}
                        </span>
                        <button
                          className="editor__link-remove-btn"
                          onClick={() => removeSocialLink(index)}
                        >
                          Remove
                        </button>
                      </div>

                      <input
                        className="editor__input"
                        type="text"
                        value={link.name}
                        onChange={(event) =>
                          updateSocialLink(index, 'name', event.target.value)
                        }
                      />
                      <input
                        className="editor__input"
                        type="text"
                        value={link.url}
                        onChange={(event) =>
                          updateSocialLink(index, 'url', event.target.value)
                        }
                      />
                    </div>
                  ))}

                  <button
                    className="editor__add-link-btn"
                    onClick={addSocialLink}
                  >
                    + Add Social Link
                  </button>
                </div>
              </>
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
                {/* Paste a picture address here. Leave it empty
                    to go back to the placeholder card. */}
                <div className="editor__field">
                  <label className="editor__label">Image URL</label>
                  <input
                    className="editor__input"
                    type="text"
                    placeholder="https://..."
                    value={editingWidget.imageUrl}
                    onChange={(event) =>
                      onUpdateWidget(
                        editingWidget.id,
                        'imageUrl',
                        event.target.value
                      )
                    }
                  />
                </div>
              </>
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
