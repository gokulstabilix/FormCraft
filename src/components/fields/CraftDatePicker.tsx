/**
 * @module formcraft/components/fields/CraftDatePicker
 * @description A form-connected date picker component built on MUI X `<DatePicker>`.
 * Automatically reads/writes from Formcraft context via `useField`.
 * Value is stored as a JS `Date | null`.
 *
 * **Important**: Requires `<LocalizationProvider>` with `AdapterDateFns`
 * to be present in the component tree (handled by `<CraftForm>` or manually).
 */

import React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { useField } from '../../core/useField';

/**
 * Props for the `<CraftDatePicker>` component.
 */
interface CraftDatePickerProps {
  /** Field name — must match a key in `initialValues`. */
  name: string;
  /** Label displayed on the date picker. */
  label: string;
  /** Minimum selectable date. */
  minDate?: Date;
  /** Maximum selectable date. */
  maxDate?: Date;
  /** Whether the field is disabled. */
  disabled?: boolean;
  /** Optional additional MUI sx styles. */
  sx?: Record<string, any>;
}

/**
 * A form-connected date picker using MUI X's `<DatePicker>`.
 * Stores values as `Date | null` in the form state.
 *
 * @param props - CraftDatePicker props.
 * @returns A MUI X DatePicker wired to the Formcraft form state.
 *
 * @example
 * ```tsx
 * <CraftDatePicker
 *   name="birthdate"
 *   label="Date of Birth"
 *   maxDate={new Date()}
 * />
 * ```
 */
export function CraftDatePicker({
  name,
  label,
  minDate,
  maxDate,
  disabled = false,
  sx,
}: CraftDatePickerProps) {
  const field = useField(name);

  return (
    <Box mb={2} sx={sx}>
      <DatePicker
        label={label}
        value={field.value || null}
        onChange={(newValue: Date | null) => {
          field.onChange(newValue);
        }}
        disabled={disabled}
        minDate={minDate}
        maxDate={maxDate}
        slotProps={{
          textField: {
            id: `craft-field-${name}`,
            name,
            fullWidth: true,
            variant: 'outlined',
            error: field.error,
            helperText: field.helperText,
            onBlur: field.onBlur,
          },
        }}
      />
    </Box>
  );
}
