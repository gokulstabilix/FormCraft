/**
 * @module formcraft/core/useFormcraft
 * @description The main hook of the Formcraft library.
 * Manages form state, validation, submission, and field registration.
 * This is the primary API surface that consumers interact with.
 */

import { useState, useCallback, useRef, useMemo } from 'react';
import {
  FormcraftConfig,
  FormcraftReturn,
  FormHelpers,
  FieldRegisterProps,
} from '../types';
import { ValidationAdapter } from './adapters/types';
import { zodAdapter } from './adapters/zodAdapter';
import { yupAdapter } from './adapters/yupAdapter';
import { joiAdapter } from './adapters/joiAdapter';
import { builtInAdapter } from './adapters/builtInAdapter';

/**
 * Resolves the appropriate validation adapter based on the schema adapter name.
 * @param adapter - The adapter name string.
 * @returns The corresponding `ValidationAdapter` implementation.
 */
function getAdapter(adapter: string): ValidationAdapter {
  switch (adapter) {
    case 'zod':
      return zodAdapter;
    case 'yup':
      return yupAdapter;
    case 'joi':
      return joiAdapter;
    case 'built-in':
      return builtInAdapter;
    default:
      return zodAdapter;
  }
}

/**
 * Deep equality check for simple objects (non-recursive, shallow for nested).
 * Used to compute `isDirty`.
 */
function isEqual(a: any, b: any): boolean {
  if (a === b) return true;
  if (a == null || b == null) return a === b;
  if (typeof a !== typeof b) return false;

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((val, i) => isEqual(val, b[i]));
  }

  if (typeof a === 'object') {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    return keysA.every((key) => isEqual(a[key], b[key]));
  }

  return false;
}

/**
 * The core form management hook for Formcraft.
 *
 * @param config - Form configuration including initial values, schema, adapter, and submit handler.
 * @returns A `FormcraftReturn` object with form state, handlers, and field registration.
 *
 * @example
 * ```tsx
 * import { useFormcraft } from 'formcraft';
 * import { z } from 'zod';
 *
 * const schema = z.object({
 *   name: z.string().min(2),
 *   email: z.string().email(),
 * });
 *
 * function MyForm() {
 *   const form = useFormcraft({
 *     initialValues: { name: '', email: '' },
 *     validationSchema: schema,
 *     schemaAdapter: 'zod',
 *     validationMode: 'onBlur',
 *     onSubmit: async (values) => {
 *       await api.post('/register', values);
 *     },
 *   });
 *
 *   return (
 *     <form onSubmit={form.handleSubmit}>
 *       <input {...form.register('name')} />
 *       <input {...form.register('email')} />
 *       <button type="submit" disabled={form.isSubmitting}>Submit</button>
 *     </form>
 *   );
 * }
 * ```
 */
export function useFormcraft(config: FormcraftConfig): FormcraftReturn {
  const {
    initialValues,
    validationSchema,
    schemaAdapter = 'zod',
    validationMode = 'onBlur',
    validationRules,
    onSubmit,
  } = config;

  // ─── State ──────────────────────────────────────────────────────────
  const [values, setValues] = useState<Record<string, any>>({ ...initialValues });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Ref to prevent double-submit
  const submittingRef = useRef(false);

  // ─── Adapter ────────────────────────────────────────────────────────
  const adapter = useMemo(() => getAdapter(schemaAdapter), [schemaAdapter]);

  /**
   * Get the schema to pass to the adapter.
   * For built-in adapter, use validationRules; otherwise use validationSchema.
   */
  const getSchema = useCallback(() => {
    if (schemaAdapter === 'built-in') {
      return validationRules || {};
    }
    return validationSchema;
  }, [schemaAdapter, validationRules, validationSchema]);

  // ─── Computed State ─────────────────────────────────────────────────

  /** Whether the form has been modified from initial values. */
  const isDirty = useMemo(() => !isEqual(values, initialValues), [values, initialValues]);

  /** Whether the form currently has no errors. */
  const isValid = useMemo(
    () => Object.keys(errors).length === 0,
    [errors]
  );

  // ─── Validation Helpers ─────────────────────────────────────────────

  /**
   * Run full-form validation.
   * @returns The error map from the adapter.
   */
  const validateAll = useCallback(async (): Promise<Record<string, string>> => {
    const schema = getSchema();
    if (!schema) return {};
    const errs = await adapter.validate(schema, values);
    setErrors(errs);
    return errs;
  }, [adapter, getSchema, values]);

  /**
   * Run single-field validation and update errors state.
   * @param name  - Field name.
   * @param value - Current field value.
   */
  const validateSingleField = useCallback(
    async (name: string, value: any) => {
      const schema = getSchema();
      if (!schema) return;

      const error = await adapter.validateField(schema, name, value, values);

      setErrors((prev) => {
        const next = { ...prev };
        if (error) {
          next[name] = error;
        } else {
          delete next[name];
        }
        return next;
      });
    },
    [adapter, getSchema, values]
  );

  // ─── Field Actions ──────────────────────────────────────────────────

  /**
   * Programmatically set a field's value.
   * Triggers validation if `validationMode` is `'onChange'`.
   * @param name  - The field name.
   * @param value - The new value.
   */
  const setFieldValue = useCallback(
    (name: string, value: any) => {
      setValues((prev) => ({ ...prev, [name]: value }));

      if (validationMode === 'onChange') {
        // Use setTimeout to ensure state has updated
        setTimeout(() => validateSingleField(name, value), 0);
      }
    },
    [validationMode, validateSingleField]
  );

  /**
   * Inject a server-side error on a specific field.
   * @param name    - The field name.
   * @param message - The error message.
   */
  const setFieldError = useCallback((name: string, message: string) => {
    setErrors((prev) => ({ ...prev, [name]: message }));
    // Also mark as touched so the error is visible
    setTouched((prev) => ({ ...prev, [name]: true }));
  }, []);

  /**
   * Reset the form to its initial state.
   * Clears all values, errors, touched state, and submit error.
   */
  const resetForm = useCallback(() => {
    setValues({ ...initialValues });
    setErrors({});
    setTouched({});
    setSubmitError(null);
    setIsSubmitting(false);
    submittingRef.current = false;
  }, [initialValues]);

  // ─── Submit ─────────────────────────────────────────────────────────

  /**
   * Handle form submission.
   * Prevents default, validates, and calls `onSubmit` if valid.
   * Manages `isSubmitting` state and catches errors.
   * @param e - Optional React form event.
   */
  const handleSubmit = useCallback(
    async (e?: React.FormEvent) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }

      // Block double-submit
      if (submittingRef.current) return;
      submittingRef.current = true;
      setIsSubmitting(true);
      setSubmitError(null);

      try {
        // Mark all fields as touched
        const allTouched: Record<string, boolean> = {};
        for (const key of Object.keys(values)) {
          allTouched[key] = true;
        }
        setTouched(allTouched);

        // Run full validation
        const validationErrors = await validateAll();

        if (Object.keys(validationErrors).length > 0) {
          // Has errors — don't submit
          return;
        }

        // Build helpers
        const helpers: FormHelpers = {
          setFieldError,
          setSubmitError: (msg: string) => setSubmitError(msg),
          resetForm,
        };

        await onSubmit(values, helpers);
      } catch (err: any) {
        setSubmitError(err?.message || 'An unexpected error occurred.');
      } finally {
        setIsSubmitting(false);
        submittingRef.current = false;
      }
    },
    [values, validateAll, onSubmit, setFieldError, resetForm]
  );

  // ─── Register ───────────────────────────────────────────────────────

  /**
   * Register a field — returns props to spread onto a field component.
   * Provides `value`, `onChange`, `onBlur`, `error`, and `helperText`.
   * @param name - The field name (must match a key in `initialValues`).
   * @returns `FieldRegisterProps` to connect the field to form state.
   */
  const register = useCallback(
    (name: string): FieldRegisterProps => {
      return {
        value: values[name] ?? '',
        onChange: (newValue: any) => {
          setValues((prev) => ({ ...prev, [name]: newValue }));

          if (validationMode === 'onChange') {
            setTimeout(() => validateSingleField(name, newValue), 0);
          }
        },
        onBlur: () => {
          setTouched((prev) => ({ ...prev, [name]: true }));

          if (validationMode === 'onBlur') {
            validateSingleField(name, values[name]);
          }
        },
        error: !!(touched[name] && errors[name]),
        helperText: touched[name] && errors[name] ? errors[name] : undefined,
      };
    },
    [values, errors, touched, validationMode, validateSingleField]
  );

  // ─── Return ─────────────────────────────────────────────────────────

  return {
    values,
    errors,
    touched,
    isSubmitting,
    isValid,
    isDirty,
    submitError,
    handleSubmit,
    resetForm,
    setFieldValue,
    setFieldError,
    register,
  };
}
