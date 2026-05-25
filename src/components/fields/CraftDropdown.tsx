/**
 * @module formcraft/components/fields/CraftDropdown
 * @description A form-connected searchable dropdown component built on
 * MUI `<Autocomplete>`. Supports async search with a loading state.
 */

import React from 'react';
import Box from '@mui/material/Box';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';
import { useField } from '../../core/useField';
import { SelectOption } from '../../types';

/**
 * Props for the `<CraftDropdown>` component.
 */
interface CraftDropdownProps {
  /** Field name — must match a key in `initialValues`. */
  name: string;
  /** Label displayed on the dropdown input. */
  label: string;
  /** Available options to choose from. */
  options: SelectOption[];
  /** Whether options are currently loading (shows spinner). */
  loading?: boolean;
  /** Whether the field is disabled. */
  disabled?: boolean;
  /** Async search callback — called as the user types in the dropdown. */
  onSearch?: (query: string) => Promise<SelectOption[]>;
  /** Optional additional MUI sx styles. */
  sx?: Record<string, any>;
}

/**
 * A form-connected searchable dropdown using MUI's `<Autocomplete>`.
 * Supports async searching via the `onSearch` prop.
 *
 * @param props - CraftDropdown props.
 * @returns A MUI Autocomplete wired to the Formcraft form state.
 *
 * @example
 * ```tsx
 * <CraftDropdown
 *   name="country"
 *   label="Country"
 *   options={countries}
 *   onSearch={async (query) => {
 *     const res = await fetch(`/api/countries?q=${query}`);
 *     return res.json();
 *   }}
 * />
 * ```
 */
export function CraftDropdown({
  name,
  label,
  options,
  loading = false,
  disabled = false,
  onSearch,
  sx,
}: CraftDropdownProps) {
  const field = useField(name);

  // Find the currently selected option based on the field value
  const selectedOption = options.find((opt) => opt.value === field.value) || null;

  return (
    <Box mb={2} sx={sx}>
      <Autocomplete
        id={`craft-field-${name}`}
        options={options}
        getOptionLabel={(option) => (typeof option === 'string' ? option : option.label)}
        isOptionEqualToValue={(option, value) => option.value === value.value}
        value={selectedOption}
        loading={loading}
        disabled={disabled}
        onChange={(_event, newValue) => {
          field.onChange(newValue ? newValue.value : '');
        }}
        onInputChange={(_event, inputValue, reason) => {
          if (reason === 'input' && onSearch) {
            onSearch(inputValue);
          }
        }}
        onBlur={field.onBlur}
        renderInput={(params) => (
          <TextField
            {...params}
            label={label}
            variant="outlined"
            fullWidth
            error={field.error}
            helperText={field.helperText}
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  {loading ? <CircularProgress color="inherit" size={20} /> : null}
                  {params.InputProps.endAdornment}
                </>
              ),
            }}
          />
        )}
      />
    </Box>
  );
}
