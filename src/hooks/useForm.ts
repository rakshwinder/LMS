'use client';

import { useState, useCallback } from 'react';
import { FormError, FormState } from '@/types';

interface UseFormOptions<T> {
  initialValues: T;
  validate?: (values: T) => FormError[];
  onSubmit: (values: T) => Promise<void>;
}

export function useForm<T extends Record<string, string>>({
  initialValues,
  validate,
  onSubmit,
}: UseFormOptions<T>) {
  const [values, setValues] = useState<T>(initialValues);
  const [state, setState] = useState<FormState>({
    errors: [],
    isLoading: false,
    isSuccess: false,
    message: '',
  });

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setValues((prev) => ({ ...prev, [name]: value }));
      // Clear field error on change
      setState((prev) => ({
        ...prev,
        errors: prev.errors.filter((err) => err.field !== name),
      }));
    },
    []
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      const validationErrors = validate ? validate(values) : [];
      if (validationErrors.length > 0) {
        setState((prev) => ({ ...prev, errors: validationErrors }));
        return;
      }

      setState((prev) => ({ ...prev, isLoading: true, errors: [], message: '' }));

      try {
        await onSubmit(values);
        setState({ errors: [], isLoading: false, isSuccess: true, message: '' });
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Something went wrong';
        setState({ errors: [], isLoading: false, isSuccess: false, message });
      }
    },
    [values, validate, onSubmit]
  );

  const getFieldError = useCallback(
    (field: string) => state.errors.find((e) => e.field === field)?.message,
    [state.errors]
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setState({ errors: [], isLoading: false, isSuccess: false, message: '' });
  }, [initialValues]);

  return { values, state, handleChange, handleSubmit, getFieldError, reset };
}
