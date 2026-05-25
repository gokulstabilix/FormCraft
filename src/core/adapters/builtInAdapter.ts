/**
 * @module formcraft/core/adapters/builtInAdapter
 * @description Built-in rule-based validation adapter for Formcraft.
 * Requires NO external validation library — validation is defined using
 * simple rule objects with types like `required`, `email`, `minLength`, etc.
 *
 * Supported rule types:
 * - `required`  — value must be non-empty
 * - `email`     — value must match email pattern
 * - `url`       — value must match URL pattern
 * - `min`       — numeric value must be >= rule.value
 * - `max`       — numeric value must be <= rule.value
 * - `minLength` — string/array length must be >= rule.value
 * - `maxLength` — string/array length must be <= rule.value
 * - `pattern`   — value must match rule.value (RegExp)
 * - `custom`    — value is validated by rule.fn()
 */

import { ValidationAdapter } from './types';
import { Rule } from '../../types';

/** Standard email regex pattern. */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Standard URL regex pattern. */
const URL_REGEX = /^https?:\/\/.+/;

/**
 * Evaluate a single rule against a value.
 * @param rule      - The rule to evaluate.
 * @param value     - The current field value.
 * @param allValues - All form values (for cross-field custom rules).
 * @returns Error message string if the rule fails, or `null` if it passes.
 */
function evaluateRule(
  rule: Rule,
  value: any,
  allValues: Record<string, any>
): string | null {
  switch (rule.type) {
    case 'required': {
      if (
        value === undefined ||
        value === null ||
        value === '' ||
        (Array.isArray(value) && value.length === 0)
      ) {
        return rule.message;
      }
      return null;
    }

    case 'email': {
      if (value && typeof value === 'string' && !EMAIL_REGEX.test(value)) {
        return rule.message;
      }
      return null;
    }

    case 'url': {
      if (value && typeof value === 'string' && !URL_REGEX.test(value)) {
        return rule.message;
      }
      return null;
    }

    case 'min': {
      const num = Number(value);
      if (value !== '' && !isNaN(num) && num < rule.value) {
        return rule.message;
      }
      return null;
    }

    case 'max': {
      const num = Number(value);
      if (value !== '' && !isNaN(num) && num > rule.value) {
        return rule.message;
      }
      return null;
    }

    case 'minLength': {
      const len = typeof value === 'string' ? value.length : Array.isArray(value) ? value.length : 0;
      if (len < rule.value) {
        return rule.message;
      }
      return null;
    }

    case 'maxLength': {
      const len = typeof value === 'string' ? value.length : Array.isArray(value) ? value.length : 0;
      if (len > rule.value) {
        return rule.message;
      }
      return null;
    }

    case 'pattern': {
      const regex = rule.value instanceof RegExp ? rule.value : new RegExp(rule.value);
      if (value && typeof value === 'string' && !regex.test(value)) {
        return rule.message;
      }
      return null;
    }

    case 'custom': {
      if (rule.fn) {
        return rule.fn(value, allValues);
      }
      return null;
    }

    default:
      return null;
  }
}

/**
 * Built-in rule-based validation adapter.
 * The `schema` parameter for this adapter is a `Record<string, Rule[]>` map
 * of field names to arrays of validation rules.
 */
export const builtInAdapter: ValidationAdapter = {
  /**
   * Validate all form values against built-in rules.
   * @param schema - A `Record<string, Rule[]>` map (the `validationRules` config).
   * @param values - Current form values.
   * @returns Field-to-error map. Empty object if all valid.
   */
  validate: async (schema: Record<string, Rule[]>, values) => {
    const errors: Record<string, string> = {};

    for (const [field, rules] of Object.entries(schema)) {
      const value = values[field];

      for (const rule of rules) {
        const error = evaluateRule(rule, value, values);
        if (error) {
          errors[field] = error;
          break; // Stop at the first failing rule per field
        }
      }
    }

    return errors;
  },

  /**
   * Validate a single field against built-in rules.
   * @param schema - A `Record<string, Rule[]>` map.
   * @param field  - The field name to validate.
   * @param value  - The current value of the field.
   * @param allValues - All current form values.
   * @returns Error string or `null` if valid.
   */
  validateField: async (schema: Record<string, Rule[]>, field, value, allValues) => {
    const rules = schema[field];

    if (!rules || rules.length === 0) {
      return null;
    }

    for (const rule of rules) {
      const error = evaluateRule(rule, value, allValues);
      if (error) {
        return error;
      }
    }

    return null;
  },
};
