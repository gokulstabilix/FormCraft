/**
 * @module formcraft/components/fields/CraftSelect
 * @description A form-connected single select component built on MUI `<Select>`.
 * Renders a dropdown with `<MenuItem>` options and auto-connects via `useField`.
 */

import React from 'react';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import { useField } from '../../core/useField';
import { SelectOption } from '../../types';

/**
 * Props for the `<CraftSelect>` component.
 */
interface CraftSelectProps {
  /** Field name — must match a key in `initialValues`. */
  name: string;
  /** Label displayed on the select input. */
  label: string;
  /** Available options to select from. */
  options: SelectOption[];
  /** Whether the field is disabled. */
  disabled?: boolean;
  /** Optional additional MUI sx styles. */
  sx?: Record<string, any>;
}

/**
 * A form-connected single select dropdown using MUI's `<Select>`.
 *
 * @param props - CraftSelect props.
 * @returns A MUI Select wired to the Formcraft form state.
 *
 * @example
 * ```tsx
 * <CraftSelect
 *   name="role"
 *   label="Role"
 *   options={[
 *     { value: 'admin', label: 'Admin' },
 *     { value: 'user', label: 'User' },
 *   ]}
 * />
 * ```
 */
export function CraftSelect({
  name,
  label,
  options,
  disabled = false,
  sx,
}: CraftSelectProps) {
  const field = useField(name);
  const labelId = `craft-select-label-${name}`;

  return (
    <Box mb={2} sx={sx}>
      <FormControl fullWidth variant="outlined" error={field.error} disabled={disabled}>
        <InputLabel id={labelId}>{label}</InputLabel>
        <Select
          id={`craft-field-${name}`}
          labelId={labelId}
          name={name}
          value={field.value ?? ''}
          label={label}
          onChange={(e) => field.onChange(e.target.value)}
          onBlur={field.onBlur}
        >
          {options.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </Select>
        {field.helperText && <FormHelperText>{field.helperText}</FormHelperText>}
      </FormControl>
    </Box>
  );
}
