function TextInput({ className = '', error, id, ...inputProps }) {
  const inputClassName = [
    'form-control',
    'form-control--input',
    error && 'form-control--invalid',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <input
      {...inputProps}
      id={id}
      className={inputClassName}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? `${id}-error` : inputProps['aria-describedby']}
    />
  );
}

export default TextInput;
