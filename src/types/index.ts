/**
 * @module formcraft/types
 * @description Core TypeScript type definitions for the Formcraft library.
 * Defines all interfaces and types used across the library including
 * form configuration, validation adapters, field components, and helpers.
 */

import React from 'react';

// ─── Schema & Validation ────────────────────────────────────────────

/**
 * Supported schema adapter identifiers.
 * - `'zod'`      — Zod validation (default, recommended)
 * - `'yup'`      — Yup validation
 * - `'joi'`      — Joi validation
 * - `'built-in'` — Rule-based validation with no external dependency
 */
export type SchemaAdapter = 'zod' | 'yup' | 'joi' | 'built-in';

/**
 * Determines when validation is triggered.
 * - `'onChange'` — Validate on every keystroke / value change
 * - `'onBlur'`  — Validate when a field loses focus (default)
 * - `'onSubmit'` — Validate only on form submission
 */
export type ValidationMode = 'onChange' | 'onBlur' | 'onSubmit';

// ─── Built-in Validation Rules ──────────────────────────────────────

/**
 * Supported rule types for the built-in validation adapter.
 */
export type RuleType =
  | 'required'
  | 'email'
  | 'url'
  | 'min'
  | 'max'
  | 'minLength'
  | 'maxLength'
  | 'pattern'
  | 'custom';

/**
 * A single validation rule used by the built-in adapter.
 */
export interface Rule {
  /** The type of validation rule to apply. */
  type: RuleType;
  /** Optional value for rules that require a threshold (e.g., min, max, minLength). */
  value?: any;
  /** Error message to display when the rule fails. */
  message: string;
  /** Custom validation function. Return `null` for valid, or an error string. */
  fn?: (val: any, allValues?: Record<string, any>) => string | null;
}

// ─── Form Helpers ───────────────────────────────────────────────────

/**
 * Helper functions passed to the `onSubmit` callback.
 * These allow the submit handler to inject server-side errors
 * and control form state after submission.
 */
export interface FormHelpers {
  /** Set an error message on a specific field (e.g., server-side validation). */
  setFieldError: (field: string, message: string) => void;
  /** Set a form-level error message (e.g., "Registration failed."). */
  setSubmitError: (message: string) => void;
  /** Reset the form to its initial values and clear all errors. */
  resetForm: () => void;
}

// ─── Form Configuration ─────────────────────────────────────────────

/**
 * Configuration object for the `useFormcraft` hook.
 */
export interface FormcraftConfig {
  /** Initial values for all form fields. */
  initialValues: Record<string, any>;
  /** Validation schema (Zod, Yup, Joi, or built-in rules object). */
  validationSchema?: any;
  /** Which schema adapter to use. Defaults to `'zod'`. */
  schemaAdapter?: SchemaAdapter;
  /** When to trigger validation. Defaults to `'onBlur'`. */
  validationMode?: ValidationMode;
  /** Validation rules for the built-in adapter. */
  validationRules?: Record<string, Rule[]>;
  /** Async submit handler called with validated form values and helpers. */
  onSubmit: (values: Record<string, any>, helpers: FormHelpers) => Promise<void>;
}

// ─── Field Registration ─────────────────────────────────────────────

/**
 * Props returned by `register(name)` to connect a field to form state.
 */
export interface FieldRegisterProps {
  /** Current value of the field. */
  value: any;
  /** Change handler — accepts the new value directly. */
  onChange: (value: any) => void;
  /** Blur handler — marks the field as touched and triggers onBlur validation. */
  onBlur: () => void;
  /** Whether the field has an error (touched && has error message). */
  error: boolean;
  /** The error message to display, or `undefined` if no error. */
  helperText: string | undefined;
}

// ─── Form Return Type ───────────────────────────────────────────────

/**
 * The complete return value of the `useFormcraft` hook.
 */
export interface FormcraftReturn {
  /** Current form values as a key-value map. */
  values: Record<string, any>;
  /** Field-level error messages as a key-value map. */
  errors: Record<string, string>;
  /** Which fields the user has interacted with. */
  touched: Record<string, boolean>;
  /** `true` while the `onSubmit` promise is pending. */
  isSubmitting: boolean;
  /** `true` when the entire schema passes validation. */
  isValid: boolean;
  /** `true` when current values differ from `initialValues`. */
  isDirty: boolean;
  /** Form-level error string (from API, etc.), or `null`. */
  submitError: string | null;
  /** Submit handler — manages loading state and error catching. */
  handleSubmit: (e?: React.FormEvent) => void;
  /** Reset the form to `initialValues` and clear all errors/touched state. */
  resetForm: () => void;
  /** Programmatically set a field value. */
  setFieldValue: (name: string, value: any) => void;
  /** Inject a server-side error on a specific field. */
  setFieldError: (name: string, message: string) => void;
  /** Register a field — returns value, onChange, onBlur, error, helperText. */
  register: (name: string) => FieldRegisterProps;
}

// ─── Select Options ─────────────────────────────────────────────────

/**
 * Option shape used by CraftSelect, CraftMultiSelect, CraftCheckboxGroup, etc.
 */
export interface SelectOption {
  /** The underlying value submitted with the form. */
  value: string | number;
  /** Human-readable label displayed to the user. */
  label: string;
}

// ─── Context Type ───────────────────────────────────────────────────

/**
 * Shape of the Formcraft React context value.
 * Extends `FormcraftReturn` to provide full form state to nested components.
 */
export type FormcraftContextValue = FormcraftReturn | null;
