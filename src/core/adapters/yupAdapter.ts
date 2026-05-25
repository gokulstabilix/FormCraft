/**
 * @module formcraft/core/adapters/yupAdapter
 * @description Yup validation adapter for Formcraft.
 * Uses `schema.validate(values, { abortEarly: false })` to collect all
 * errors, then maps `ValidationError.inner` to field-level error messages.
 *
 * Yup is an optional peer dependency — this adapter only runs when
 * `schemaAdapter: 'yup'` is specified.
 */

import { ValidationAdapter } from './types';

/**
 * Creates a Yup validation adapter.
 * @returns A `ValidationAdapter` backed by Yup's `validate` API.
 */
export const yupAdapter: ValidationAdapter = {
  /**
   * Validate all form values against a Yup schema.
   * @param schema - A Yup object schema (e.g., `yup.object().shape({...})`).
   * @param values - Current form values.
   * @returns Field-to-error map. Empty object if all valid.
   */
  validate: async (schema, values) => {
    try {
      await schema.validate(values, { abortEarly: false });
      return {};
    } catch (err: any) {
      const errors: Record<string, string> = {};

      if (err.inner && Array.isArray(err.inner)) {
        for (const validationError of err.inner) {
          const field = validationError.path;
          // Only keep the first error per field
          if (field && !errors[field]) {
            errors[field] = validationError.message;
          }
        }
      }

      return errors;
    }
  },

  /**
   * Validate a single field against a Yup schema.
   * Uses `schema.validateAt()` to validate just the specified field path.
   * @param schema - A Yup object schema.
   * @param field  - The field name to validate.
   * @param value  - The current value of the field.
   * @param allValues - All current form values.
   * @returns Error string or `null` if valid.
   */
  validateField: async (schema, field, value, allValues) => {
    try {
      const merged = { ...allValues, [field]: value };
      await schema.validateAt(field, merged);
      return null;
    } catch (err: any) {
      return err.message || 'Validation failed';
    }
  },
};
