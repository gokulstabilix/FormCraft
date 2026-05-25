/**
 * @module formcraft/components/fields/CraftSwitch
 * @description Form-connected switch toggle using MUI Switch + FormControlLabel.
 */

import React from 'react';
import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import { useField } from '../../core/useField';

interface CraftSwitchProps {
  name: string;
  label: string;
  disabled?: boolean;
  sx?: Record<string, any>;
}

/**
 * Form-connected switch toggle. Stores a boolean value.
 */
export function CraftSwitch({ name, label, disabled = false, sx }: CraftSwitchProps) {
  const field = useField(name);

  return (
    <Box mb={2} sx={sx}>
      <FormControl error={field.error}>
        <FormControlLabel
          control={
            <Switch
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
