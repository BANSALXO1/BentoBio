import FormField from '../FormControls/FormField';
import TextArea from '../FormControls/TextArea';
import TextInput from '../FormControls/TextInput';
import useFormValidation from '../../hooks/useFormValidation';
import { validateProfile } from '../../utils/validation';

function ProfileForm({ profile, onProfileChange, isEditingProfile, onStopEditingProfile }) {
  const { errors, validateAll, validateField } = useFormValidation(validateProfile);

  function handleChange(field, value) {
    const nextProfile = { ...profile, [field]: value };
    onProfileChange({ [field]: value });

    if (errors[field]) {
      validateField(field, nextProfile);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (validateAll(profile)) {
      onStopEditingProfile();
    }
  }

  return (
    <form
      className={
        isEditingProfile
          ? 'editor__section-card editor__section-card--active'
          : 'editor__section-card'
      }
      onSubmit={handleSubmit}
      noValidate
    >
      <FormField id="profile-name" label="Name" error={errors.name} required>
        <TextInput
          id="profile-name"
          type="text"
          autoComplete="name"
          value={profile.name}
          error={errors.name}
          onChange={(event) => handleChange('name', event.target.value)}
          onBlur={() => validateField('name', profile)}
        />
      </FormField>

      <FormField id="profile-role" label="Role" error={errors.role} required>
        <TextInput
          id="profile-role"
          type="text"
          value={profile.role}
          error={errors.role}
          onChange={(event) => handleChange('role', event.target.value)}
          onBlur={() => validateField('role', profile)}
        />
      </FormField>

      <FormField id="profile-bio" label="Bio" error={errors.bio} required>
        <TextArea
          id="profile-bio"
          rows={3}
          maxLength={220}
          value={profile.bio}
          error={errors.bio}
          onChange={(event) => handleChange('bio', event.target.value)}
          onBlur={() => validateField('bio', profile)}
        />
      </FormField>

      <FormField
        id="profile-initials"
        label="Avatar initials"
        hint="One to three letters."
        error={errors.initials}
        required
      >
        <TextInput
          id="profile-initials"
          className="form-control--small"
          type="text"
          maxLength={3}
          value={profile.initials}
          error={errors.initials}
          onChange={(event) => handleChange('initials', event.target.value)}
          onBlur={() => validateField('initials', profile)}
        />
      </FormField>

      {isEditingProfile && (
        <button className="editor__stop-editing-btn" type="submit">
          Done Editing Profile
        </button>
      )}
    </form>
  );
}

export default ProfileForm;
