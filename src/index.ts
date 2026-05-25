/**
 * @module formcraft
 * @description Public API surface for the Formcraft library.
 * "Craft forms that just work."
 *
 * Re-exports all hooks, components, adapters, and types.
 */

// ─── Core Hook ──────────────────────────────────────────────────────
export { useFormcraft } from './core/useFormcraft';

// ─── Context ────────────────────────────────────────────────────────
export { FormcraftProvider, useFormcraftContext } from './core/FormcraftContext';

// ─── Field Hook ─────────────────────────────────────────────────────
export { useField } from './core/useField';

// ─── Adapters ───────────────────────────────────────────────────────
export { zodAdapter } from './core/adapters/zodAdapter';
export { yupAdapter } from './core/adapters/yupAdapter';
export { joiAdapter } from './core/adapters/joiAdapter';
export { builtInAdapter } from './core/adapters/builtInAdapter';

// ─── Adapter Types ──────────────────────────────────────────────────
export type { ValidationAdapter } from './core/adapters/types';

// ─── Components ─────────────────────────────────────────────────────
export { CraftForm } from './components/CraftForm';
export { CraftSubmitButton } from './components/CraftSubmitButton';
export { CraftFormAlert } from './components/CraftFormAlert';

// ─── Field Components ───────────────────────────────────────────────
export { CraftTextField } from './components/fields/CraftTextField';
export { CraftDatePicker } from './components/fields/CraftDatePicker';
export { CraftSelect } from './components/fields/CraftSelect';
export { CraftMultiSelect } from './components/fields/CraftMultiSelect';
export { CraftDropdown } from './components/fields/CraftDropdown';
export { CraftCheckbox } from './components/fields/CraftCheckbox';
export { CraftCheckboxGroup } from './components/fields/CraftCheckboxGroup';
export { CraftRadioGroup } from './components/fields/CraftRadioGroup';
export { CraftSwitch } from './components/fields/CraftSwitch';

// ─── Types ──────────────────────────────────────────────────────────
export type {
  SchemaAdapter,
  ValidationMode,
  RuleType,
  Rule,
  FormHelpers,
  FormcraftConfig,
  FieldRegisterProps,
  FormcraftReturn,
  SelectOption,
  FormcraftContextValue,
} from './types';
