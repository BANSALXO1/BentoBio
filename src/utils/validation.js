const widgetSizes = new Set(['small', 'medium', 'wide', 'tall']);

function validateText(value, label, minimumLength = 1, maximumLength = 240) {
  const trimmedValue = value?.trim() ?? '';

  if (!trimmedValue) {
    return `${label} is required.`;
  }

  if (trimmedValue.length < minimumLength) {
    return `${label} must be at least ${minimumLength} characters.`;
  }

  if (trimmedValue.length > maximumLength) {
    return `${label} must be ${maximumLength} characters or fewer.`;
  }

  return null;
}

function validateWebUrl(value, label) {
  try {
    const url = new URL(value);

    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return `${label} must start with http:// or https://.`;
    }
  } catch {
    return `${label} must be a valid URL.`;
  }

  return null;
}

function addError(errors, field, error) {
  if (error) {
    errors[field] = error;
  }
}

export function validateProfile(profile) {
  const errors = {};

  addError(errors, 'name', validateText(profile.name, 'Name', 2, 60));
  addError(errors, 'role', validateText(profile.role, 'Role', 2, 80));
  addError(errors, 'bio', validateText(profile.bio, 'Bio', 10, 220));

  if (!/^[a-zA-Z]{1,3}$/.test(profile.initials?.trim() ?? '')) {
    errors.initials = 'Use one to three letters for avatar initials.';
  }

  return errors;
}

export function validateWidget(widget) {
  const errors = {};

  if (!widgetSizes.has(widget.size)) {
    errors.size = 'Choose a valid card size.';
  }

  if (widget.type === 'about') {
    addError(errors, 'title', validateText(widget.title, 'Title', 2, 60));
    addError(errors, 'text', validateText(widget.text, 'Text', 10, 300));
  }

  if (widget.type === 'social') {
    addError(errors, 'title', validateText(widget.title, 'Title', 2, 60));

    if (!widget.links.length) {
      errors.links = 'Add at least one social link.';
    }

    widget.links.forEach((link, index) => {
      addError(
        errors,
        `links.${index}.name`,
        validateText(link.name, 'Link name', 2, 50)
      );
      addError(
        errors,
        `links.${index}.url`,
        validateWebUrl(link.url, 'Link URL')
      );
    });
  }

  if (widget.type === 'project') {
    addError(errors, 'tag', validateText(widget.tag, 'Tag', 2, 30));
    addError(errors, 'title', validateText(widget.title, 'Title', 2, 60));
    addError(
      errors,
      'description',
      validateText(widget.description, 'Description', 10, 300)
    );
    addError(errors, 'linkText', validateText(widget.linkText, 'Link text', 2, 60));
  }

  if (widget.type === 'music') {
    addError(errors, 'title', validateText(widget.title, 'Title', 2, 60));
    addError(errors, 'song', validateText(widget.song, 'Song', 2, 100));
    addError(errors, 'artist', validateText(widget.artist, 'Artist', 2, 100));
  }

  if (widget.type === 'image') {
    addError(errors, 'title', validateText(widget.title, 'Title', 2, 60));

    if (widget.imageUrl.trim()) {
      addError(errors, 'imageUrl', validateWebUrl(widget.imageUrl, 'Image URL'));
    }
  }

  return errors;
}
