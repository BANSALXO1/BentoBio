const STORAGE_KEY = 'bentobio:workspace';
const REQUEST_DELAY = 450;

function waitForResponse() {
  return new Promise((resolve) => {
    window.setTimeout(resolve, REQUEST_DELAY);
  });
}

function getStorage() {
  if (typeof window === 'undefined' || !window.localStorage) {
    throw new Error('Browser storage is unavailable.');
  }

  return window.localStorage;
}

function isSavedWorkspace(value) {
  return (
    value &&
    typeof value === 'object' &&
    value.profile &&
    typeof value.profile === 'object' &&
    Array.isArray(value.widgets)
  );
}

export async function loadBentoData() {
  await waitForResponse();

  const storedWorkspace = getStorage().getItem(STORAGE_KEY);

  if (!storedWorkspace) {
    return null;
  }

  let workspace;

  try {
    workspace = JSON.parse(storedWorkspace);
  } catch {
    throw new Error('Your saved BentoBio data could not be read.');
  }

  if (!isSavedWorkspace(workspace)) {
    throw new Error('Your saved BentoBio data has an unsupported format.');
  }

  return workspace;
}

export async function saveBentoData(workspace) {
  await waitForResponse();

  if (!isSavedWorkspace(workspace)) {
    throw new Error('BentoBio could not save incomplete workspace data.');
  }

  getStorage().setItem(STORAGE_KEY, JSON.stringify(workspace));
}
