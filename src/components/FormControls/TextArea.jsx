function TextArea({ className = '', error, id, ...textareaProps }) {
  const textareaClassName = [
    'form-control',
    'form-control--textarea',
    error && 'form-control--invalid',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <textarea
      {...textareaProps}
      id={id}
      className={textareaClassName}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? `${id}-error` : textareaProps['aria-describedby']}
    />
  );
}

export default TextArea;
