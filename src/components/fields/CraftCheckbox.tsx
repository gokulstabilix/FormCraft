/**
 * @module formcraft/components/fields/CraftCheckbox
 * @description A form-connected single checkbox component built on
 * MUI `<Checkbox>` + `<FormControlLabel>`.
 * Stores a boolean value in form state.
 */

import React from 'react';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import { useField } from '../../core/useField';

/**
 * Props for the `<CraftCheckbox>` component.
 */
interface CraftCheckboxProps {
  /** Field name — must match a key in `initialValues`. */
  name: string;
  /** Label displayed next to the checkbox. */
  label: string;
  /** Whether the checkbox is disabled. */
  disabled?: boolean;
  /** Optional additional MUI sx styles. */
  sx?: Record<string, any>;
}

/**
 * A form-connected checkbox using MUI's `<Checkbox>` with `<FormControlLabel>`.
 * Stores a `boolean` value in the form state.
 *
 * @param props - CraftCheckbox props.
 * @returns A MUI Checkbox wired to the Formcraft form state.
 *
 * @example
 * ```tsx
 * <CraftCheckbox name="agreed" label="I agree to the Terms & Conditions" />
 * ```
 */
export function CraftCheckbox({
  name,
  label,
  disabled = false,
  sx,
}: CraftCheckboxProps) {
  const field = useField(name);

  return (
    <Box mb={2} sx={sx}>
      <FormControl error={field.error}>
        <FormControlLabel
          control={
            <Checkbox
              id={`craft-field-${name}`}
              name={name}
              checked={!!field.value}
              onChange={(e) => field.onChange(e.target.checked)}
              onBlur={field.onBlur}
              disabled={disabled}
            />
          }
          label={label}
        />
        {field.helperText && <FormHelperText>{field.helperText}</FormHelperText>}
      </FormControl>
    </Box>
  );
}
