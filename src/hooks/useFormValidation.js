import { useCallback, useState } from 'react';

function useFormValidation(validate) {
  const [errors, setErrors] = useState({});

  const validateAll = useCallback(
    (values) => {
      const nextErrors = validate(values);
      setErrors(nextErrors);

      return Object.keys(nextErrors).length === 0;
    },
    [validate]
  );

  const validateField = useCallback(
    (field, values) => {
      const nextErrors = validate(values);
      const fieldError = nextErrors[field];

      setErrors((currentErrors) => {
        if (fieldError) {
          return { ...currentErrors, [field]: fieldError };
        }

        if (!(field in currentErrors)) {
          return currentErrors;
        }

        const remainingErrors = { ...currentErrors };
        delete remainingErrors[field];
        return remainingErrors;
      });

      return !fieldError;
    },
    [validate]
  );

  const resetValidation = useCallback(() => {
    setErrors({});
  }, []);

  return { errors, validateAll, validateField, resetValidation };
}

export default useFormValidation;
