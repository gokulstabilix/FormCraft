/**
 * @module formcraft/components/fields/CraftCheckboxGroup
 * @description A form-connected checkbox group component built on
 * MUI `<FormGroup>` with multiple `<Checkbox>` items.
 * Value is always an array of selected option values.
 */

import React from 'react';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import { useField } from '../../core/useField';
import { SelectOption } from '../../types';

/**
 * Props for the `<CraftCheckboxGroup>` component.
 */
interface CraftCheckboxGroupProps {
  /** Field name — must match a key in `initialValues`. */
  name: string;
  /** Group label displayed above the checkboxes. */
  label: string;
  /** Available checkbox options. */
  options: SelectOption[];
  /** Whether all checkboxes are disabled. */
  disabled?: boolean;
  /** Optional additional MUI sx styles. */
  sx?: Record<string, any>;
}

/**
 * A form-connected checkbox group using MUI's `<FormGroup>`.
 * Stores an array of selected values in form state.
 *
 * @param props - CraftCheckboxGroup props.
 * @returns A MUI FormGroup of Checkboxes wired to the Formcraft form state.
 *
 * @example
 * ```tsx
 * <CraftCheckboxGroup
 *   name="permissions"
 *   label="Permissions"
 *   options={[
 *     { value: 'read', label: 'Read' },
 *     { value: 'write', label: 'Write' },
 *     { value: 'delete', label: 'Delete' },
 *   ]}
 * />
 * ```
 */
export function CraftCheckboxGroup({
  name,
  label,
  options,
  disabled = false,
  sx,
}: CraftCheckboxGroupProps) {
  const field = useField(name);
  const selectedValues: (string | number)[] = Array.isArray(field.value) ? field.value : [];

  const handleChange = (optionValue: string | number, checked: boolean) => {
    let newValues: (string | number)[];
    if (checked) {
      newValues = [...selectedValues, optionValue];
    } else {
      newValues = selectedValues.filter((v) => v !== optionValue);
    }
    field.onChange(newValues);
  };

  return (
    <Box mb={2} sx={sx}>
      <FormControl component="fieldset" error={field.error} disabled={disabled}>
        <FormLabel component="legend">{label}</FormLabel>
        <FormGroup>
          {options.map((opt) => (
            <FormControlLabel
              key={opt.value}
              control={
                <Checkbox
                  id={`craft-field-${name}-${opt.value}`}
                  checked={selectedValues.includes(opt.value)}
                  onChange={(e) => handleChange(opt.value, e.target.checked)}
                  onBlur={field.onBlur}
                  name={`${name}[]`}
                />
              }
              label={opt.label}
            />
          ))}
        </FormGroup>
        {field.helperText && <FormHelperText>{field.helperText}</FormHelperText>}
      </FormControl>
    </Box>
  );
}
