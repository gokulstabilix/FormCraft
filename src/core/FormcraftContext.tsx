/**
 * @module formcraft/core/FormcraftContext
 * @description React context and provider for Formcraft.
 * Enables field components to automatically connect to the form
 * without prop drilling. Used internally by `<CraftForm>`.
 */

import React, { createContext, useContext } from 'react';
import { FormcraftReturn, FormcraftContextValue } from '../types';

/**
 * React context that holds the current Formcraft form state.
 * Defaults to `null` — consumers must be wrapped in a `<FormcraftProvider>`.
 */
export const FormcraftContext = createContext<FormcraftContextValue>(null);

/**
 * Props for the `<FormcraftProvider>` component.
 */
interface FormcraftProviderProps {
  /** The return value from `useFormcraft()`. */
  form: FormcraftReturn;
  /** Child components that will have access to the form context. */
  children: React.ReactNode;
}

/**
 * Provider component that makes Formcraft form state available
 * to all nested field components via React context.
 *
 * @param props - Provider props containing the form instance and children.
 * @returns The provider-wrapped children.
 *
 * @example
 * ```tsx
 * const form = useFormcraft({ ... });
 *
 * return (
 *   <FormcraftProvider form={form}>
 *     <CraftTextField name="email" label="Email" />
 *   </FormcraftProvider>
 * );
 * ```
 */
export function FormcraftProvider({ form, children }: FormcraftProviderProps) {
  return (
    <FormcraftContext.Provider value={form}>
      {children}
    </FormcraftContext.Provider>
  );
}

/**
 * Hook to access the Formcraft context from within a field component.
 * Throws an error if used outside a `<FormcraftProvider>` or `<CraftForm>`.
 *
 * @returns The current `FormcraftReturn` from context.
 * @throws Error if no `FormcraftProvider` is found in the component tree.
 */
export function useFormcraftContext(): FormcraftReturn {
  const context = useContext(FormcraftContext);

  if (!context) {
    throw new Error(
      'useFormcraftContext must be used within a <CraftForm> or <FormcraftProvider>. ' +
      'Wrap your field components inside <CraftForm form={...}>.'
    );
  }

  return context;
}
