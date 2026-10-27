import { useEffect } from 'react';
import FormField from '../FormControls/FormField';
import SelectInput from '../FormControls/SelectInput';
import TextArea from '../FormControls/TextArea';
import TextInput from '../FormControls/TextInput';
import useFormValidation from '../../hooks/useFormValidation';
import { validateWidget } from '../../utils/validation';

function WidgetForm({ widget, onUpdateWidget, onStopEditing }) {
  const { errors, validateAll, validateField, resetValidation } = useFormValidation(validateWidget);

  useEffect(() => {
    resetValidation();
  }, [widget.id, resetValidation]);

  function handleChange(field, value) {
    const nextWidget = { ...widget, [field]: value };
    onUpdateWidget(widget.id, field, value);

    if (errors[field]) {
      validateField(field, nextWidget);
    }
  }

  function updateSocialLink(index, field, value) {
    const links = widget.links.map((link, linkIndex) =>
      linkIndex === index ? { ...link, [field]: value } : link
    );
    const nextWidget = { ...widget, links };
    const errorKey = `links.${index}.${field}`;

    onUpdateWidget(widget.id, 'links', links);

    if (errors[errorKey]) {
      validateField(errorKey, nextWidget);
    }
  }

  function addSocialLink() {
    const links = [...widget.links, { name: 'New Link', url: 'https://' }];
    onUpdateWidget(widget.id, 'links', links);

    if (errors.links) {
      validateField('links', { ...widget, links });
    }
  }

  function removeSocialLink(index) {
    const links = widget.links.filter((link, linkIndex) => linkIndex !== index);
    const nextWidget = { ...widget, links };

    onUpdateWidget(widget.id, 'links', links);

    if (Object.keys(errors).some((key) => key.startsWith('links'))) {
      validateAll(nextWidget);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (validateAll(widget)) {
      onStopEditing();
    }
  }

  return (
    <form className="editor__section-card" onSubmit={handleSubmit} noValidate>
      <p className="editor__edit-type">Type: <strong>{widget.type}</strong></p>

      <FormField id="widget-size" label="Size" error={errors.size} required>
        <SelectInput
          id="widget-size"
          value={widget.size}
          error={errors.size}
          onChange={(event) => handleChange('size', event.target.value)}
          onBlur={() => validateField('size', widget)}
        >
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="wide">Wide</option>
          <option value="tall">Tall</option>
        </SelectInput>
      </FormField>

      {widget.type === 'about' && (
        <>
          <FormField id="widget-title" label="Title" error={errors.title} required>
            <TextInput
              id="widget-title"
              type="text"
              maxLength={60}
              value={widget.title}
              error={errors.title}
              onChange={(event) => handleChange('title', event.target.value)}
              onBlur={() => validateField('title', widget)}
            />
          </FormField>
          <FormField id="widget-text" label="Text" error={errors.text} required>
            <TextArea
              id="widget-text"
              rows={3}
              maxLength={300}
              value={widget.text}
              error={errors.text}
              onChange={(event) => handleChange('text', event.target.value)}
              onBlur={() => validateField('text', widget)}
            />
          </FormField>
        </>
      )}

      {widget.type === 'social' && (
        <>
          <FormField id="widget-title" label="Title" error={errors.title} required>
            <TextInput
              id="widget-title"
              type="text"
              maxLength={60}
              value={widget.title}
              error={errors.title}
              onChange={(event) => handleChange('title', event.target.value)}
              onBlur={() => validateField('title', widget)}
            />
          </FormField>

          <FormField id="social-links" label="Social links" error={errors.links} required>
            {widget.links.map((link, index) => {
              const nameError = errors[`links.${index}.name`];
              const urlError = errors[`links.${index}.url`];

              return (
                <div className="editor__link-row" key={`${link.name}-${index}`}>
                  <div className="editor__link-row-head">
                    <span className="editor__link-row-name">Link {index + 1}</span>
                    <button
                      className="editor__link-remove-btn"
                      type="button"
                      onClick={() => removeSocialLink(index)}
                    >
                      Remove
                    </button>
                  </div>
                  <FormField id={`social-link-name-${index}`} error={nameError}>
                    <TextInput
                      id={`social-link-name-${index}`}
                      type="text"
                      placeholder="Name"
                      aria-label={`Social link ${index + 1} name`}
                      maxLength={50}
                      value={link.name}
                      error={nameError}
                      onChange={(event) => updateSocialLink(index, 'name', event.target.value)}
                      onBlur={() => validateField(`links.${index}.name`, widget)}
                    />
                  </FormField>
                  <FormField id={`social-link-url-${index}`} error={urlError}>
                    <TextInput
                      id={`social-link-url-${index}`}
                      type="url"
                      placeholder="https://example.com"
                      aria-label={`Social link ${index + 1} URL`}
                      value={link.url}
                      error={urlError}
                      onChange={(event) => updateSocialLink(index, 'url', event.target.value)}
                      onBlur={() => validateField(`links.${index}.url`, widget)}
                    />
                  </FormField>
                </div>
              );
            })}

            <button className="editor__add-link-btn" type="button" onClick={addSocialLink}>
              + Add Social Link
            </button>
          </FormField>
        </>
      )}

      {widget.type === 'project' && (
        <>
          <FormField id="widget-tag" label="Tag" error={errors.tag} required>
            <TextInput
              id="widget-tag"
              type="text"
              maxLength={30}
              value={widget.tag}
              error={errors.tag}
              onChange={(event) => handleChange('tag', event.target.value)}
              onBlur={() => validateField('tag', widget)}
            />
          </FormField>
          <FormField id="widget-title" label="Title" error={errors.title} required>
            <TextInput
              id="widget-title"
              type="text"
              maxLength={60}
              value={widget.title}
              error={errors.title}
              onChange={(event) => handleChange('title', event.target.value)}
              onBlur={() => validateField('title', widget)}
            />
          </FormField>
          <FormField id="widget-description" label="Description" error={errors.description} required>
            <TextArea
              id="widget-description"
              rows={3}
              maxLength={300}
              value={widget.description}
              error={errors.description}
              onChange={(event) => handleChange('description', event.target.value)}
              onBlur={() => validateField('description', widget)}
            />
          </FormField>
          <FormField id="widget-link-text" label="Link text" error={errors.linkText} required>
            <TextInput
              id="widget-link-text"
              type="text"
              maxLength={60}
              value={widget.linkText}
              error={errors.linkText}
              onChange={(event) => handleChange('linkText', event.target.value)}
              onBlur={() => validateField('linkText', widget)}
            />
          </FormField>
        </>
      )}

      {widget.type === 'music' && (
        <>
          <FormField id="widget-title" label="Title" error={errors.title} required>
            <TextInput
              id="widget-title"
              type="text"
              maxLength={60}
              value={widget.title}
              error={errors.title}
              onChange={(event) => handleChange('title', event.target.value)}
              onBlur={() => validateField('title', widget)}
            />
          </FormField>
          <FormField id="widget-song" label="Song" error={errors.song} required>
            <TextInput
              id="widget-song"
              type="text"
              maxLength={100}
              value={widget.song}
              error={errors.song}
              onChange={(event) => handleChange('song', event.target.value)}
              onBlur={() => validateField('song', widget)}
            />
          </FormField>
          <FormField id="widget-artist" label="Artist" error={errors.artist} required>
            <TextInput
              id="widget-artist"
              type="text"
              maxLength={100}
              value={widget.artist}
              error={errors.artist}
              onChange={(event) => handleChange('artist', event.target.value)}
              onBlur={() => validateField('artist', widget)}
            />
          </FormField>
        </>
      )}

      {widget.type === 'image' && (
        <>
          <FormField id="widget-title" label="Title" error={errors.title} required>
            <TextInput
              id="widget-title"
              type="text"
              maxLength={60}
              value={widget.title}
              error={errors.title}
              onChange={(event) => handleChange('title', event.target.value)}
              onBlur={() => validateField('title', widget)}
            />
          </FormField>
          <FormField
            id="widget-image-url"
            label="Image URL"
            hint="Optional. Leave blank to use the placeholder."
            error={errors.imageUrl}
          >
            <TextInput
              id="widget-image-url"
              type="url"
              placeholder="https://example.com/image.jpg"
              value={widget.imageUrl}
              error={errors.imageUrl}
              onChange={(event) => handleChange('imageUrl', event.target.value)}
              onBlur={() => validateField('imageUrl', widget)}
            />
          </FormField>
        </>
      )}

      <button className="editor__stop-editing-btn" type="submit">
        Save Widget
      </button>
    </form>
  );
}

export default WidgetForm;
