/**
 * @module formcraft/components/fields/CraftMultiSelect
 * @description A form-connected multi-select component built on MUI `<Select multiple>`.
 * Renders selected values as MUI `<Chip>` components.
 * Value is always stored as an array in form state.
 */

import React from 'react';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import Chip from '@mui/material/Chip';
import { useField } from '../../core/useField';
import { SelectOption } from '../../types';

/**
 * Props for the `<CraftMultiSelect>` component.
 */
interface CraftMultiSelectProps {
  /** Field name — must match a key in `initialValues`. */
  name: string;
  /** Label displayed on the multi-select input. */
  label: string;
  /** Available options to select from. */
  options: SelectOption[];
  /** Whether the field is disabled. */
  disabled?: boolean;
  /** Optional additional MUI sx styles. */
  sx?: Record<string, any>;
}

/**
 * A form-connected multi-select using MUI's `<Select multiple>`.
 * Selected values are displayed as chips.
 *
 * @param props - CraftMultiSelect props.
 * @returns A MUI multi-select wired to the Formcraft form state.
 *
 * @example
 * ```tsx
 * <CraftMultiSelect
 *   name="tags"
 *   label="Tags"
 *   options={[
 *     { value: 'react', label: 'React' },
 *     { value: 'vue', label: 'Vue' },
 *     { value: 'angular', label: 'Angular' },
 *   ]}
 * />
 * ```
 */
export function CraftMultiSelect({
  name,
  label,
  options,
  disabled = false,
  sx,
}: CraftMultiSelectProps) {
  const field = useField(name);
  const labelId = `craft-multiselect-label-${name}`;
  const selectedValues = Array.isArray(field.value) ? field.value : [];

  return (
    <Box mb={2} sx={sx}>
      <FormControl fullWidth variant="outlined" error={field.error} disabled={disabled}>
        <InputLabel id={labelId}>{label}</InputLabel>
        <Select
          id={`craft-field-${name}`}
          labelId={labelId}
          name={name}
          multiple
          value={selectedValues}
          label={label}
          onChange={(e) => {
            const val = e.target.value;
            // MUI returns a comma-separated string or an array
            field.onChange(typeof val === 'string' ? val.split(',') : val);
          }}
          onBlur={field.onBlur}
          renderValue={(selected: any) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {(selected as string[]).map((val) => {
                const option = options.find((o) => o.value === val);
                return <Chip key={val} label={option?.label ?? val} size="small" />;
              })}
            </Box>
          )}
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
