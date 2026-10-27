import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import Editor from '../components/Editor/Editor';
import Modal from '../components/Modal/Modal';
import Preview from '../components/Preview/Preview';
import useBento from '../hooks/useBento';
import { showToast as showToastAction } from '../redux/toastSlice';
import './Builder.css';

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

  // These states only control this workspace, so they remain local.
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

  // undefined when nothing is being edited
  const editingWidget = widgets.find(
    (widget) => widget.id === editingWidgetId
  );

  function startEditingWidget(id) {
    setEditingWidgetId(id);
  }

  function stopEditingWidget() {
    setEditingWidgetId(null);
  }

  function startEditingProfile() {
    setIsEditingProfile(true);
  }

  function stopEditingProfile() {
    setIsEditingProfile(false);
  }

  function handleAddWidget(type) {
    const widgetLabels = {
      about: 'About',
      social: 'Social',
      project: 'Project',
      music: 'Music',
      image: 'Image',
    };

    addWidget(type);
    showToast({
      title: `${widgetLabels[type]} widget added`,
      message: 'Use its Edit button in the preview to customize it.',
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
          <p className="builder__eyebrow">Personal page workspace</p>
          <h1 className="builder__title">Build your Bento</h1>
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
            onClick={saveBento}
            disabled={!isDirty || isSaving}
          >
            {saveButtonLabel}
          </button>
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

      {/* both branches read the same state, so nothing is lost
          when switching modes */}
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
              onProfileChange={updateProfile}
              isEditingProfile={isEditingProfile}
              onStopEditingProfile={stopEditingProfile}
              onAddWidget={handleAddWidget}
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
              onDeleteWidget={requestWidgetDeletion}
            />
          </main>
        </div>
      )}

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
