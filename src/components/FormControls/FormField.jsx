import './FormControls.css';

function FormField({ id, label, hint, error, required = false, children }) {
  return (
    <div className="form-field">
      {label && (
        <label className="form-field__label" htmlFor={id}>
          {label}
          {required && <span className="form-field__required" aria-hidden="true"> *</span>}
        </label>
      )}
      {children}
      {hint && <p className="form-field__hint" id={`${id}-hint`}>{hint}</p>}
      {error && <p className="form-field__error" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  );
}

export default FormField;
