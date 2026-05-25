/**
 * @module formcraft/core/adapters/zodAdapter
 * @description Zod validation adapter — the default and recommended adapter
 * for Formcraft. Uses `z.object().safeParse()` to validate form values and
 * maps `ZodError` issues to field-level error messages.
 *
 * Supports all common Zod types: string, number, date, boolean, array, enum,
 * and modifiers like .min(), .max(), .email(), .url(), .regex(), .optional(), .nullable().
 */

import { ValidationAdapter } from './types';

/**
 * Creates a Zod validation adapter.
 * @returns A `ValidationAdapter` backed by Zod's `safeParse` API.
 */
export const zodAdapter: ValidationAdapter = {
  /**
   * Validate all form values against a Zod schema.
   * @param schema - A `z.object(...)` schema.
   * @param values - Current form values.
   * @returns Field-to-error map. Empty object if all valid.
   */
  validate: async (schema, values) => {
    const result = schema.safeParse(values);

    if (result.success) {
      return {};
    }

    const errors: Record<string, string> = {};

    for (const issue of result.error.issues) {
      // Build the field path from the issue's path array (supports nested paths)
      const fieldPath = issue.path.join('.');
      // Only keep the first error per field
      if (fieldPath && !errors[fieldPath]) {
        errors[fieldPath] = issue.message;
      }
    }

    return errors;
  },

  /**
   * Validate a single field against a Zod schema.
   * Parses all values to get cross-field context, then returns the error
   * for the specified field only.
   * @param schema - A `z.object(...)` schema.
   * @param field  - The field name to validate.
   * @param value  - The current value of the field.
   * @param allValues - All current form values.
   * @returns Error string or `null` if valid.
   */
  validateField: async (schema, field, value, allValues) => {
    // Merge the updated value into all values for cross-field validation
    const merged = { ...allValues, [field]: value };
    const result = schema.safeParse(merged);

    if (result.success) {
      return null;
    }

    // Find the first issue matching this field
    for (const issue of result.error.issues) {
      const fieldPath = issue.path.join('.');
      if (fieldPath === field) {
        return issue.message;
      }
    }

    return null;
  },
};
