/**
 * @module formcraft/core/useField
 * @description Per-field connection hook that reads from Formcraft context.
 * Used internally by all `<Craft*>` field components to get their value,
 * error state, and change/blur handlers from the form.
 */

import { useMemo } from 'react';
import { useFormcraftContext } from './FormcraftContext';
import { FieldRegisterProps } from '../types';

/**
 * Hook to connect a single field to the Formcraft form context.
 * Returns all the props needed to render and control the field.
 *
 * @param name - The field name (must match a key in `initialValues`).
 * @returns `FieldRegisterProps` containing value, onChange, onBlur, error, and helperText.
 *
 * @example
 * ```tsx
 * function CraftTextField({ name, label }: { name: string; label: string }) {
 *   const field = useField(name);
 *   return (
 *     <TextField
 *       label={label}
 *       value={field.value}
 *       onChange={(e) => field.onChange(e.target.value)}
 *       onBlur={field.onBlur}
 *       error={field.error}
 *       helperText={field.helperText}
 *     />
 *   );
 * }
 * ```
 */
export function useField(name: string): FieldRegisterProps {
  const form = useFormcraftContext();
  const registered = form.register(name);

  return useMemo(
    () => registered,
    [registered.value, registered.error, registered.helperText]
  );
}
