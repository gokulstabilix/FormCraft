/**
 * @module formcraft/components/CraftForm
 * @description The root form component for Formcraft.
 * Wraps children in a Formcraft context provider and renders
 * a MUI `<Box component="form">` element.
 */

import React from 'react';
import Box from '@mui/material/Box';
import { FormcraftReturn } from '../types';
import { FormcraftProvider } from '../core/FormcraftContext';

/**
 * Props for the `<CraftForm>` component.
 */
interface CraftFormProps {
  /** The return value from `useFormcraft()`. */
  form: FormcraftReturn;
  /** Child components (field components, buttons, etc.). */
  children: React.ReactNode;
  /** Optional additional CSS styles for the form container. */
  sx?: Record<string, any>;
}

/**
 * Root form component that provides Formcraft context to all nested fields
 * and handles form submission.
 *
 * @param props - CraftForm props.
 * @returns A form element wrapping the provided children with Formcraft context.
 *
 * @example
 * ```tsx
 * const form = useFormcraft({ ... });
 *
 * return (
 *   <CraftForm form={form}>
 *     <CraftTextField name="email" label="Email" />
 *     <CraftSubmitButton>Register</CraftSubmitButton>
 *   </CraftForm>
 * );
 * ```
 */
export function CraftForm({ form, children, sx }: CraftFormProps) {
  return (
    <FormcraftProvider form={form}>
      <Box
        component="form"
        onSubmit={form.handleSubmit}
        noValidate
        autoComplete="off"
        sx={{ width: '100%', ...sx }}
      >
        {children}
      </Box>
    </FormcraftProvider>
  );
}
