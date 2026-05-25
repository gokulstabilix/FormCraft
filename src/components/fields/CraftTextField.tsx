/**
 * @module formcraft/components/fields/CraftTextField
 * @description A form-connected text input component built on MUI `<TextField>`.
 * Automatically reads/writes from Formcraft context via `useField`.
 * Supports text, email, password, number, and multiline (textarea) input types.
 */

import React from 'react';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import { useField } from '../../core/useField';

/**
 * Props for the `<CraftTextField>` component.
 */
interface CraftTextFieldProps {
  /** Field name — must match a key in `initialValues`. */
  name: string;
  /** Label displayed above the input. */
  label: string;
  /** Input type. Defaults to `'text'`. */
  type?: 'text' | 'email' | 'password' | 'number' | 'textarea';
  /** Placeholder text shown when the field is empty. */
  placeholder?: string;
  /** Whether the field is disabled. */
  disabled?: boolean;
  /** Whether the field is required (shows asterisk). */
  required?: boolean;
  /** Whether to render as a multiline textarea. */
  multiline?: boolean;
  /** Number of rows for multiline mode. */
  rows?: number;
  /** Optional additional MUI sx styles. */
  sx?: Record<string, any>;
}

/**
 * A form-connected text field component using MUI's `<TextField>`.
 * Automatically connects to the Formcraft form context.
 *
 * @param props - CraftTextField props.
 * @returns A MUI TextField wired to the Formcraft form state.
 *
 * @example
 * ```tsx
 * <CraftTextField name="email" label="Email Address" type="email" required />
 * ```
 */
export function CraftTextField({
  name,
  label,
  type = 'text',
  placeholder,
  disabled = false,
  required = false,
  multiline = false,
  rows,
  sx,
}: CraftTextFieldProps) {
  const field = useField(name);

  const isMultiline = multiline || type === 'textarea';
  const inputType = type === 'textarea' ? undefined : type;

  return (
    <Box mb={2} sx={sx}>
      <TextField
        id={`craft-field-${name}`}
        name={name}
        label={label}
        type={inputType}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        multiline={isMultiline}
        rows={isMultiline ? (rows || 4) : undefined}
        fullWidth
        variant="outlined"
        value={field.value ?? ''}
        onChange={(e) => {
          const val = type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value;
          field.onChange(val);
        }}
        onBlur={field.onBlur}
        error={field.error}
        helperText={field.helperText}
      />
    </Box>
  );
}
