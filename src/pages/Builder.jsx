import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import Icon from '../components/Icon/Icon';
import Modal from '../components/Modal/Modal';
import Preview from '../components/Preview/Preview';
import useBento from '../hooks/useBento';
import { showToast as showToastAction } from '../redux/toastSlice';
import './Builder.css';

const widgetAddActions = [
  { type: 'about', label: 'About' },
  { type: 'social', label: 'Social' },
  { type: 'project', label: 'Project' },
  { type: 'music', label: 'Music' },
  { type: 'image', label: 'Image' },
];

function Builder() {
  const {
    profile,
    widgets,
    updateProfile,
    addWidget,
    updateWidget,
    deleteWidget,
    isDirty,
    saveStatus,
    saveError,
    saveBento,
  } = useBento();
  const dispatch = useDispatch();
  const showToast = useCallback(
    (notification) => dispatch(showToastAction(notification)),
    [dispatch]
  );

  // Local workspace UI states
  const [editingWidgetId, setEditingWidgetId] = useState(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [widgetPendingDeletion, setWidgetPendingDeletion] = useState(null);
  const previousSaveStatus = useRef(saveStatus);

  useEffect(() => {
    if (saveStatus === previousSaveStatus.current) {
      return;
    }

    if (saveStatus === 'success') {
      showToast({
        title: 'Workspace saved',
        message: 'Your latest Bento changes are stored in this browser.',
        variant: 'success',
      });
    }

    if (saveStatus === 'error') {
      showToast({
        title: 'Save failed',
        message: saveError || 'Your changes are still available in the editor.',
        variant: 'error',
      });
    }

    previousSaveStatus.current = saveStatus;
  }, [saveError, saveStatus, showToast]);

  function toggleEditingWidget(id) {
    setIsEditingProfile(false);
    setEditingWidgetId((currentId) => (currentId === id ? null : id));
  }

  function stopEditingWidget() {
    setEditingWidgetId(null);
  }

  function toggleEditingProfile() {
    setEditingWidgetId(null);
    setIsEditingProfile((currentValue) => !currentValue);
  }

  function stopEditingProfile() {
    setIsEditingProfile(false);
  }

  function handleAddWidget(type) {
    const createdWidget = addWidget(type);
    const label = widgetAddActions.find((item) => item.type === type)?.label || 'Widget';

    if (createdWidget) {
      setIsEditingProfile(false);
      setEditingWidgetId(createdWidget.id);
    }

    showToast({
      title: `${label} widget added`,
      message: 'Customize it directly below the new card.',
      variant: 'success',
    });
  }

  function requestWidgetDeletion(id) {
    const widget = widgets.find((currentWidget) => currentWidget.id === id);

    if (widget) {
      setWidgetPendingDeletion(widget);
    }
  }

  const closeWidgetDeletion = useCallback(() => {
    setWidgetPendingDeletion(null);
  }, []);

  function confirmWidgetDeletion() {
    if (!widgetPendingDeletion) {
      return;
    }

    deleteWidget(widgetPendingDeletion.id);

    if (editingWidgetId === widgetPendingDeletion.id) {
      setEditingWidgetId(null);
    }

    showToast({
      title: 'Widget deleted',
      message: `${widgetPendingDeletion.title || 'The widget'} was removed from your Bento.`,
      variant: 'success',
    });
    closeWidgetDeletion();
  }

  const isSaving = saveStatus === 'saving';
  const saveButtonLabel = isSaving
    ? 'Saving…'
    : saveStatus === 'error'
      ? 'Retry save'
      : 'Save changes';

  return (
    <section className="builder">
      <header className="builder__toolbar">
        <div>
          <h1 className="builder__title">
            <span className="builder__slash" aria-hidden="true">/</span>builder
          </h1>
          <p className="builder__eyebrow">
            Click Edit on any card to customize it directly below — no side scrolling.
          </p>
        </div>

        <div className="builder__topbar-actions">
          {isDirty && !isSaving && saveStatus !== 'error' && (
            <span className="builder__save-status">Unsaved changes</span>
          )}
          {saveStatus === 'success' && !isDirty && (
            <span className="builder__save-status builder__save-status--success">Saved</span>
          )}
          {saveError && <span className="builder__save-error" role="alert">{saveError}</span>}
          <button
            className="builder__save-btn"
            type="button"
            onClick={saveBento}
            disabled={!isDirty || isSaving}
          >
            {saveButtonLabel}
          </button>
          {isPreviewMode ? (
            <button
              className="builder__preview-btn"
              type="button"
              onClick={() => setIsPreviewMode(false)}
            >
              <Icon name="edit" size={14} />
              <span>Back to Edit</span>
            </button>
          ) : (
            <button
              className="builder__preview-btn"
              type="button"
              onClick={() => setIsPreviewMode(true)}
            >
              <Icon name="eye" size={15} />
              <span>Preview</span>
            </button>
          )}
        </div>
      </header>

      {!isPreviewMode && (
        <div className="builder__quick-bar" aria-label="Add a widget">
          <span className="builder__quick-label">
            <span className="builder__slash" aria-hidden="true">+</span> add-widget:
          </span>
          <div className="builder__quick-buttons">
            {widgetAddActions.map((item) => (
              <button
                key={item.type}
                className="builder__quick-btn"
                type="button"
                onClick={() => handleAddWidget(item.type)}
              >
                <Icon name={item.type} size={14} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <main className={isPreviewMode ? 'builder__canvas builder__canvas--full' : 'builder__canvas'}>
        <Preview
          profile={profile}
          widgets={widgets}
          isEditingProfile={isEditingProfile}
          editingWidgetId={editingWidgetId}
          onEditProfile={toggleEditingProfile}
          onStopEditingProfile={stopEditingProfile}
          onProfileChange={updateProfile}
          onEditWidget={toggleEditingWidget}
          onStopEditingWidget={stopEditingWidget}
          onUpdateWidget={updateWidget}
          onDeleteWidget={requestWidgetDeletion}
          isPreviewMode={isPreviewMode}
        />
      </main>

      <Modal
        isOpen={Boolean(widgetPendingDeletion)}
        onClose={closeWidgetDeletion}
        title="Delete this widget?"
        description={`“${widgetPendingDeletion?.title || 'This widget'}” will be permanently removed from your Bento.`}
      >
        <div className="builder__modal-actions">
          <button className="builder__modal-cancel" type="button" onClick={closeWidgetDeletion}>
            Keep widget
          </button>
          <button className="builder__modal-delete" type="button" onClick={confirmWidgetDeletion}>
            Delete widget
          </button>
        </div>
      </Modal>
    </section>
  );
}

export default Builder;
