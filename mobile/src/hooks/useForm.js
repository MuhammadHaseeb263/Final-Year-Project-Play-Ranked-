import { useCallback, useState } from 'react';
import { ApiError } from '../services';

/**
 * Small form helper used by every screen with inputs.
 * - validate(values) returns { field: message } for invalid fields (see utils/validation.js).
 * - handleSubmit(onValid) validates, runs onValid, and maps backend field errors onto inputs.
 * - formError holds a general message (e.g. "Incorrect email or password").
 */
export default function useForm(initialValues, validate = () => ({})) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setValue = useCallback((name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => (current[name] ? { ...current, [name]: '' } : current));
    setFormError('');
  }, []);

  /** Returns an onChangeText-style handler for a field: onChangeText={field('email')} */
  const field = useCallback((name) => (value) => setValue(name, value), [setValue]);

  const handleSubmit = useCallback(
    (onValid) => async () => {
      const validationErrors = validate(values);
      setErrors(validationErrors);
      if (Object.keys(validationErrors).length > 0) return;

      setIsSubmitting(true);
      setFormError('');
      try {
        await onValid(values);
      } catch (error) {
        const fieldErrors = error instanceof ApiError ? error.fieldErrors : {};
        if (Object.keys(fieldErrors).length > 0) setErrors(fieldErrors);
        else setFormError(error.message ?? 'Something went wrong');
      } finally {
        setIsSubmitting(false);
      }
    },
    [validate, values],
  );

  return { values, errors, formError, isSubmitting, setValue, setValues, setErrors, setFormError, field, handleSubmit };
}
