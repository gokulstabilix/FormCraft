/**
 * @module formcraft/components/fields/CraftRadioGroup
 * @description Form-connected radio group using MUI RadioGroup.
 */

import React from 'react';
import Box from '@mui/material/Box';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import { useField } from '../../core/useField';
import { SelectOption } from '../../types';

interface CraftRadioGroupProps {
  name: string;
  label: string;
  options: SelectOption[];
  disabled?: boolean;
  sx?: Record<string, any>;
}

/**
 * Form-connected radio group. Stores a single selected value.
 */
export function CraftRadioGroup({ name, label, options, disabled = false, sx }: CraftRadioGroupProps) {
  const field = useField(name);

  return (
    <Box mb={2} sx={sx}>
      <FormControl component="fieldset" error={field.error} disabled={disabled}>
        <FormLabel component="legend">{label}</FormLabel>
        <RadioGroup
          id={`craft-field-${name}`}
          name={name}
          value={field.value ?? ''}
          onChange={(e) => field.onChange(e.target.value)}
          onBlur={field.onBlur}
        >
          {options.map((opt) => (
            <FormControlLabel key={opt.value} value={opt.value} control={<Radio />} label={opt.label} />
          ))}
        </RadioGroup>
        {field.helperText && <FormHelperText>{field.helperText}</FormHelperText>}
      </FormControl>
    </Box>
  );
}
