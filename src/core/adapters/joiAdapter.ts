/**
 * @module formcraft/core/adapters/joiAdapter
 * @description Joi validation adapter for Formcraft.
 * Uses `schema.validate(values, { abortEarly: false })` and maps
 * `error.details` array to field-level error messages.
 *
 * Joi is an optional peer dependency — this adapter only runs when
 * `schemaAdapter: 'joi'` is specified.
 */

import { ValidationAdapter } from './types';

/**
 * Creates a Joi validation adapter.
 * @returns A `ValidationAdapter` backed by Joi's `validate` API.
 */
export const joiAdapter: ValidationAdapter = {
  /**
   * Validate all form values against a Joi schema.
   * @param schema - A Joi object schema (e.g., `Joi.object({...})`).
   * @param values - Current form values.
   * @returns Field-to-error map. Empty object if all valid.
   */
  validate: async (schema, values) => {
    const result = schema.validate(values, { abortEarly: false });

    if (!result.error) {
      return {};
    }

    const errors: Record<string, string> = {};

    for (const detail of result.error.details) {
      // Joi paths are arrays; join them with '.' for nested fields
      const field = detail.path.join('.');
      // Only keep the first error per field
      if (field && !errors[field]) {
        errors[field] = detail.message;
      }
    }

    return errors;
  },

  /**
   * Validate a single field against a Joi schema.
   * Validates all values but only returns the error for the specified field.
   * @param schema - A Joi object schema.
   * @param field  - The field name to validate.
   * @param value  - The current value of the field.
   * @param allValues - All current form values.
   * @returns Error string or `null` if valid.
   */
  validateField: async (schema, field, value, allValues) => {
    const merged = { ...allValues, [field]: value };
    const result = schema.validate(merged, { abortEarly: false });

    if (!result.error) {
      return null;
    }

    // Find the first error matching this field
    for (const detail of result.error.details) {
      const errorField = detail.path.join('.');
      if (errorField === field) {
        return detail.message;
      }
    }

    return null;
  },
};
