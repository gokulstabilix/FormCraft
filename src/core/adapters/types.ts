/**
 * @module formcraft/core/adapters/types
 * @description Defines the `ValidationAdapter` interface — the contract
 * that all validation adapters (Zod, Yup, Joi, built-in) must implement.
 * This enables a clean, swappable validation architecture.
 */

/**
 * A validation adapter provides two methods:
 * - `validate`      — validate all fields against a schema
 * - `validateField` — validate a single field against a schema
 *
 * Both return error maps or single error strings (async).
 *
 * @example
 * ```ts
 * const adapter: ValidationAdapter = {
 *   validate: async (schema, values) => {
 *     // Return { fieldName: 'error message', ... }
 *     return {};
 *   },
 *   validateField: async (schema, field, value, allValues) => {
 *     // Return error string or null
 *     return null;
 *   },
 * };
 * ```
 */
export interface ValidationAdapter {
  /**
   * Validate all form values against the provided schema.
   * @param schema - The validation schema (type depends on adapter).
   * @param values - All current form values.
   * @returns A promise resolving to a map of field names to error messages.
   *          An empty object means no errors.
   */
  validate: (
    schema: any,
    values: Record<string, any>
  ) => Promise<Record<string, string>>;

  /**
   * Validate a single field against the provided schema.
   * @param schema - The validation schema (type depends on adapter).
   * @param field  - The name of the field to validate.
   * @param value  - The current value of the field.
   * @param allValues - All current form values (for cross-field validation).
   * @returns A promise resolving to an error string, or `null` if valid.
   */
  validateField: (
    schema: any,
    field: string,
    value: any,
    allValues: Record<string, any>
  ) => Promise<string | null>;
}
