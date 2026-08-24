import { useState } from 'react';
import { Link } from 'react-router-dom';
import Editor from '../components/Editor/Editor';
import Preview from '../components/Preview/Preview';
import initialWidgets from '../data/widgets';
import './Builder.css';

// Builder is the main workspace page.
// It OWNS five pieces of state:
//   1. profile          — the user's name, role, bio, initials
//   2. widgets          — the array of widget cards in the Bento grid
//   3. editingWidgetId  — which widget is currently being edited (null = none)
//   4. isEditingProfile — true/false: is the Profile section active in the Editor?
//   5. isPreviewMode    — true/false: hide the Editor and show only the Bento page
//
// Builder passes data and functions DOWN to Editor and Preview through props.
function Builder() {
  // ----- Profile state -----
  const [profile, setProfile] = useState({
    name: 'Your Name',
    role: 'Creative Developer',
    bio: 'Building things for the web.',
    initials: 'JD',
  });

  // ----- Widgets state -----
  const [widgets, setWidgets] = useState(initialWidgets);

  // ----- Editing state -----
  // null means no widget is being edited.
  // A number means that widget's id is currently selected for editing.
  const [editingWidgetId, setEditingWidgetId] = useState(null);

  // ----- Profile editing state -----
  // Just a true/false flag. The Profile form itself never moves or changes:
  // this only tells the Editor to highlight the Profile section
  // when the user clicks "Edit Profile" on the Profile card.
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // ----- Preview mode state -----
  // false → normal Builder: Editor on the left, Preview on the right.
  // true  → full preview: the Editor is hidden and only the Bento page shows.
  //
  // This is only a true/false flag. The profile and widgets state above
  // is NOT copied or reset, so every edit the user made is still there
  // when they switch back to editing.
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // ----- Find the widget being edited -----
  // .find() looks through the array and returns the FIRST object
  // where widget.id matches editingWidgetId.
  // If nothing matches (or editingWidgetId is null), it returns undefined.
  const editingWidget = widgets.find(
    (widget) => widget.id === editingWidgetId
  );

  // ----- Add widget -----
  // Every new widget also gets a default size of 'medium'
  // so it always has a size the Bento grid can use.
  // The user can change it later in the Editor.
  function addWidget(type) {
    let newWidget;

    if (type === 'about') {
      newWidget = {
        id: Date.now(),
        type: 'about',
        size: 'medium',
        title: 'About',
        text: 'Tell people about yourself.',
      };
    } else if (type === 'social') {
      newWidget = {
        id: Date.now(),
        type: 'social',
        size: 'medium',
        title: 'Connect',
        links: [
          {
            name: 'GitHub',
            url: 'https://github.com/',
          },
        ],
      };
    } else if (type === 'project') {
      newWidget = {
        id: Date.now(),
        type: 'project',
        size: 'medium',
        tag: 'Project',
        title: 'New Project',
        description: 'Add your project description.',
        linkText: 'View project →',
      };
    } else if (type === 'music') {
      newWidget = {
        id: Date.now(),
        type: 'music',
        size: 'medium',
        title: 'Now Playing',
        song: 'Song Name',
        artist: 'Artist Name',
      };
    } else if (type === 'image') {
      newWidget = {
        id: Date.now(),
        type: 'image',
        size: 'medium',
        title: 'Photo',
        imageUrl: '',
      };
    }

    setWidgets([...widgets, newWidget]);
  }

  // ----- Start editing a widget -----
  // Sets which widget is being edited by storing its id.
  function startEditingWidget(id) {
    setEditingWidgetId(id);
  }

  // ----- Stop editing -----
  function stopEditingWidget() {
    setEditingWidgetId(null);
  }

  // ----- Start / stop editing the profile -----
  // These only flip the isEditingProfile flag.
  // The Profile inputs in the Editor stay exactly where they are.
  function startEditingProfile() {
    setIsEditingProfile(true);
  }

  function stopEditingProfile() {
    setIsEditingProfile(false);
  }

  // ----- Update one field of one widget -----
  // .map() loops through EVERY widget in the array.
  // When we find the one with the matching id, we create a NEW object
  // with the updated field. All other widgets stay the same.
  //
  // [field] is a computed property name — it lets us use a variable
  // as the property name. For example:
  //   field = 'title'  →  { ...widget, title: value }
  //   field = 'song'   →  { ...widget, song: value }
  function updateWidget(id, field, value) {
    const updatedWidgets = widgets.map((widget) => {
      if (widget.id === id) {
        return {
          ...widget,
          [field]: value,
        };
      }
      return widget;
    });

    setWidgets(updatedWidgets);
  }

  // ----- Delete a widget -----
  // .filter() creates a NEW array that includes every widget
  // EXCEPT the one with the matching id.
  //
  // If we're currently editing the deleted widget, stop editing.
  function deleteWidget(id) {
    const remainingWidgets = widgets.filter(
      (widget) => widget.id !== id
    );

    setWidgets(remainingWidgets);

    if (editingWidgetId === id) {
      setEditingWidgetId(null);
    }
  }

  return (
    <div className="builder">
      {/* ===== Top bar ===== */}
      <header className="builder__topbar">
        <Link to="/" className="builder__logo">
          <span className="builder__logo-icon">⬡</span>
          <span className="builder__logo-text">BentoBio</span>
        </Link>

        {/* The same button switches preview mode on and off.
            Its label changes depending on isPreviewMode. */}
        <div className="builder__topbar-actions">
          {isPreviewMode ? (
            <button
              className="builder__preview-btn"
              onClick={() => setIsPreviewMode(false)}
            >
              ← Back to Edit
            </button>
          ) : (
            <button
              className="builder__preview-btn"
              onClick={() => setIsPreviewMode(true)}
            >
              Preview
            </button>
          )}
        </div>
      </header>

      {/* ===== Main area =====
          In preview mode we show ONLY the Preview component, centered,
          with no Edit/Delete buttons on the cards.
          Otherwise we show the normal Editor + Preview workspace.

          Both branches read the SAME profile and widgets state,
          so nothing is duplicated and nothing is lost when switching. */}
      {isPreviewMode ? (
        <main className="builder__preview-panel builder__preview-panel--full">
          <Preview
            profile={profile}
            widgets={widgets}
            isPreviewMode={isPreviewMode}
          />
        </main>
      ) : (
        <div className="builder__workspace">
          <aside className="builder__editor-panel">
            <Editor
              profile={profile}
              onProfileChange={setProfile}
              isEditingProfile={isEditingProfile}
              onStopEditingProfile={stopEditingProfile}
              onAddWidget={addWidget}
              editingWidget={editingWidget}
              onUpdateWidget={updateWidget}
              onStopEditing={stopEditingWidget}
            />
          </aside>

          <main className="builder__preview-panel">
            <Preview
              profile={profile}
              widgets={widgets}
              onEditProfile={startEditingProfile}
              onEditWidget={startEditingWidget}
              onDeleteWidget={deleteWidget}
            />
          </main>
        </div>
      )}
    </div>
  );
}

export default Builder;