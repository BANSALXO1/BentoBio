function SelectInput({ children, className = '', error, id, ...selectProps }) {
  const selectClassName = [
    'form-control',
    'form-control--select',
    error && 'form-control--invalid',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <select
      {...selectProps}
      id={id}
      className={selectClassName}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? `${id}-error` : selectProps['aria-describedby']}
    >
      {children}
    </select>
  );
}

export default SelectInput;
