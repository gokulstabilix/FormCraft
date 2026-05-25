/**
 * @module formcraft/components/CraftFormAlert
 * @description Displays form-level errors using MUI Alert.
 * Auto-reads submitError from Formcraft context and renders
 * an error alert when present.
 */

import React from 'react';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import { useFormcraftContext } from '../core/FormcraftContext';

interface CraftFormAlertProps {
  sx?: Record<string, any>;
}

/**
 * Displays the form-level submitError in a MUI Alert.
 * Only renders when submitError is non-null.
 */
export function CraftFormAlert({ sx }: CraftFormAlertProps) {
  const { submitError } = useFormcraftContext();

  if (!submitError) return null;

  return (
    <Box mb={2} sx={sx}>
      <Alert id="craft-form-alert" severity="error" variant="filled">
        {submitError}
      </Alert>
    </Box>
  );
}
