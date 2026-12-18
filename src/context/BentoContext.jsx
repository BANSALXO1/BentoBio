import {
  useCallback,
  useMemo,
  useRef,
  useState,
} from 'react';
import initialWidgets from '../data/widgets';
import { loadBentoData, saveBentoData } from '../services/bentoService';
import BentoContext from './bentoContext';

const initialProfile = {
  name: 'Your Name',
  role: 'Creative Developer',
  bio: 'Building things for the web.',
  initials: 'JD',
};

function getInitialWidgets() {
  return initialWidgets.map((widget) => ({
    ...widget,
    ...(widget.links && { links: widget.links.map((link) => ({ ...link })) }),
  }));
}

function createWidget(type) {
  const id = Date.now();

  if (type === 'about') {
    return { id, type: 'about', size: 'medium', title: 'About', text: 'Tell people about yourself.' };
  }

  if (type === 'social') {
    return {
      id,
      type: 'social',
      size: 'medium',
      title: 'Connect',
      links: [{ name: 'GitHub', url: 'https://github.com/' }],
    };
  }

  if (type === 'project') {
    return {
      id,
      type: 'project',
      size: 'medium',
      tag: 'Project',
      title: 'New Project',
      description: 'Add your project description.',
      linkText: 'View project →',
    };
  }

  if (type === 'music') {
    return {
      id,
      type: 'music',
      size: 'medium',
      title: 'Now Playing',
      song: 'Song Name',
      artist: 'Artist Name',
    };
  }

  if (type === 'image') {
    return { id, type: 'image', size: 'medium', title: 'Photo', imageUrl: '' };
  }

  return null;
}

function getErrorMessage(error, fallbackMessage) {
  return error instanceof Error ? error.message : fallbackMessage;
}

export function BentoProvider({ children }) {
  const [profile, setProfile] = useState({ ...initialProfile });
  const [widgets, setWidgets] = useState(getInitialWidgets);
  const [loadStatus, setLoadStatus] = useState('idle');
  const [loadError, setLoadError] = useState(null);
  const [saveStatus, setSaveStatus] = useState('idle');
  const [saveError, setSaveError] = useState(null);
  const [isDirty, setIsDirty] = useState(false);
  const revisionRef = useRef(0);
  const isLoadingRef = useRef(false);
  const isSavingRef = useRef(false);

  const markWorkspaceChanged = useCallback(() => {
    revisionRef.current += 1;
    setIsDirty(true);
    setSaveStatus('idle');
    setSaveError(null);
  }, []);

  const loadBento = useCallback(async () => {
    if (isLoadingRef.current) {
      return;
    }

    isLoadingRef.current = true;
    setLoadStatus('loading');
    setLoadError(null);

    try {
      const savedWorkspace = await loadBentoData();

      if (savedWorkspace) {
        setProfile(savedWorkspace.profile);
        setWidgets(savedWorkspace.widgets);
      }

      setIsDirty(false);
      setLoadStatus('success');
    } catch (error) {
      setLoadStatus('error');
      setLoadError(getErrorMessage(error, 'BentoBio could not load your workspace.'));
    } finally {
      isLoadingRef.current = false;
    }
  }, []);

  const continueWithStarterData = useCallback(() => {
    revisionRef.current = 0;
    setProfile({ ...initialProfile });
    setWidgets(getInitialWidgets());
    setLoadStatus('success');
    setLoadError(null);
    setIsDirty(false);
  }, []);

  const saveBento = useCallback(async () => {
    if (isSavingRef.current) {
      return;
    }

    const workspace = { profile, widgets };
    const revisionAtSaveStart = revisionRef.current;
    isSavingRef.current = true;
    setSaveStatus('saving');
    setSaveError(null);

    try {
      await saveBentoData(workspace);

      if (revisionRef.current === revisionAtSaveStart) {
        setSaveStatus('success');
        setIsDirty(false);
      } else {
        setSaveStatus('idle');
        setIsDirty(true);
      }
    } catch (error) {
      setSaveStatus('error');
      setSaveError(getErrorMessage(error, 'BentoBio could not save your changes.'));
    } finally {
      isSavingRef.current = false;
    }
  }, [profile, widgets]);

  const updateProfile = useCallback((updates) => {
    setProfile((currentProfile) => ({ ...currentProfile, ...updates }));
    markWorkspaceChanged();
  }, [markWorkspaceChanged]);

  const addWidget = useCallback((type) => {
    const newWidget = createWidget(type);

    if (newWidget) {
      setWidgets((currentWidgets) => [...currentWidgets, newWidget]);
      markWorkspaceChanged();
    }

    return newWidget;
  }, [markWorkspaceChanged]);

  const updateWidget = useCallback((id, field, value) => {
    setWidgets((currentWidgets) =>
      currentWidgets.map((widget) =>
        widget.id === id ? { ...widget, [field]: value } : widget
      )
    );
    markWorkspaceChanged();
  }, [markWorkspaceChanged]);

  const deleteWidget = useCallback((id) => {
    setWidgets((currentWidgets) => currentWidgets.filter((widget) => widget.id !== id));
    markWorkspaceChanged();
  }, [markWorkspaceChanged]);

  const value = useMemo(() => ({
    profile,
    widgets,
    loadStatus,
    loadError,
    saveStatus,
    saveError,
    isDirty,
    loadBento,
    continueWithStarterData,
    saveBento,
    updateProfile,
    addWidget,
    updateWidget,
    deleteWidget,
  }), [
    profile,
    widgets,
    loadStatus,
    loadError,
    saveStatus,
    saveError,
    isDirty,
    loadBento,
    continueWithStarterData,
    saveBento,
    updateProfile,
    addWidget,
    updateWidget,
    deleteWidget,
  ]);

  return <BentoContext.Provider value={value}>{children}</BentoContext.Provider>;
}
