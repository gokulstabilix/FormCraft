/**
 * @module formcraft/components/CraftSubmitButton
 * @description Form-connected submit button using MUI Lab LoadingButton.
 * Shows a CircularProgress spinner while isSubmitting is true.
 */

import React from 'react';
import Box from '@mui/material/Box';
import LoadingButton from '@mui/lab/LoadingButton';
import { useFormcraftContext } from '../core/FormcraftContext';

interface CraftSubmitButtonProps {
  children: React.ReactNode;
  fullWidth?: boolean;
  variant?: 'contained' | 'outlined' | 'text';
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';
  disabled?: boolean;
  sx?: Record<string, any>;
}

/**
 * Form-connected submit button. Automatically shows loading state
 * while the form is submitting and disables to prevent double-submit.
 */
export function CraftSubmitButton({
  children,
  fullWidth = true,
  variant = 'contained',
  color = 'primary',
  disabled = false,
  sx,
}: CraftSubmitButtonProps) {
  const { isSubmitting } = useFormcraftContext();

  return (
    <Box mb={2} sx={sx}>
      <LoadingButton
        id="craft-submit-button"
        type="submit"
        fullWidth={fullWidth}
        variant={variant}
        color={color}
        loading={isSubmitting}
        disabled={disabled}
        size="large"
      >
        {children}
      </LoadingButton>
    </Box>
  );
}
