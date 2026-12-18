import { Fragment, useEffect, useRef } from 'react';
import ProfileForm from '../Editor/ProfileForm';
import WidgetForm from '../Editor/WidgetForm';
import Icon from '../Icon/Icon';
import Widget from '../Widgets/Widget';
import './Preview.css';

// Bento grid preview + instant inline editor directly below the active card.
function Preview({
  profile,
  widgets,
  isEditingProfile = false,
  editingWidgetId = null,
  onEditProfile,
  onStopEditingProfile,
  onProfileChange,
  onEditWidget,
  onStopEditingWidget,
  onUpdateWidget,
  onDeleteWidget,
  isPreviewMode = false,
}) {
  const inlineEditorRef = useRef(null);
  const activeKey = isEditingProfile
    ? 'profile'
    : editingWidgetId !== null
      ? `widget-${editingWidgetId}`
      : null;

  useEffect(() => {
    if (!activeKey || !inlineEditorRef.current) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      inlineEditorRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }, 30);

    return () => window.clearTimeout(timer);
  }, [activeKey]);

  return (
    <div className="preview">
      <div className="preview__grid">
        <div
          className={
            isEditingProfile && !isPreviewMode
              ? 'preview__card preview__card--profile preview__card--editing'
              : 'preview__card preview__card--profile'
          }
        >
          {!isPreviewMode && (
            <div className="widget__controls">
              <button
                className={
                  isEditingProfile
                    ? 'widget__control-btn widget__control-btn--active'
                    : 'widget__control-btn'
                }
                type="button"
                onClick={onEditProfile}
              >
                {isEditingProfile ? 'Editing Profile' : 'Edit Profile'}
              </button>
            </div>
          )}
          <div className="preview__avatar">{profile.initials}</div>
          <h2 className="preview__name">{profile.name}</h2>
          <p className="preview__role">{profile.role}</p>
          <p className="preview__bio">{profile.bio}</p>
        </div>

        {!isPreviewMode && isEditingProfile && (
          <section
            ref={inlineEditorRef}
            className="preview__inline-editor"
            aria-label="Edit profile"
          >
            <div className="preview__inline-head">
              <span className="preview__inline-title">
                <span className="preview__inline-hash" aria-hidden="true">#</span>
                editing-profile
              </span>
              <button
                className="preview__inline-close"
                type="button"
                onClick={onStopEditingProfile}
                aria-label="Close profile editor"
              >
                <Icon name="close" size={14} />
              </button>
            </div>
            <div className="preview__inline-body">
              <ProfileForm
                profile={profile}
                onProfileChange={onProfileChange}
                isEditingProfile={isEditingProfile}
                onStopEditingProfile={onStopEditingProfile}
              />
            </div>
          </section>
        )}

        {widgets.map((widget) => {
          const isEditingThis = !isPreviewMode && editingWidgetId === widget.id;

          return (
            <Fragment key={widget.id}>
              <Widget
                widget={widget}
                onEdit={onEditWidget}
                onDelete={onDeleteWidget}
                isPreviewMode={isPreviewMode}
                isEditing={isEditingThis}
              />

              {isEditingThis && (
                <section
                  ref={inlineEditorRef}
                  className="preview__inline-editor"
                  aria-label={`Edit ${widget.title || widget.type} widget`}
                >
                  <div className="preview__inline-head">
                    <span className="preview__inline-title">
                      <span className="preview__inline-hash" aria-hidden="true">#</span>
                      editing-{widget.type}: {widget.title || 'untitled'}
                    </span>
                    <button
                      className="preview__inline-close"
                      type="button"
                      onClick={onStopEditingWidget}
                      aria-label="Close widget editor"
                    >
                      <Icon name="close" size={14} />
                    </button>
                  </div>
                  <div className="preview__inline-body">
                    <WidgetForm
                      widget={widget}
                      onUpdateWidget={onUpdateWidget}
                      onStopEditing={onStopEditingWidget}
                    />
                  </div>
                </section>
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

export default Preview;
