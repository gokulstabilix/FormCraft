# Formcraft

> **Craft forms that just work.**

A production-ready React form management library built on **Material UI**, powered by **Zod** validation (with swappable adapters for Yup, Joi, or built-in rules), and written in TypeScript.

---

## 📦 Installation

```bash
# Core (always required)
npm install formcraft @mui/material @mui/lab @mui/x-date-pickers @emotion/react @emotion/styled

# Default validator (recommended)
npm install zod

# Or use an alternative
npm install yup    # for Yup adapter
npm install joi    # for Joi adapter
# No install needed for built-in adapter
```

---

## ⚡ Quick Start

```tsx
import { z } from 'zod';
import { useFormcraft, CraftForm, CraftTextField, CraftSubmitButton } from 'formcraft';

const schema = z.object({
  name:  z.string().min(2, 'Min 2 characters'),
  email: z.string().email('Invalid email'),
});

function MyForm() {
  const form = useFormcraft({
    initialValues: { name: '', email: '' },
    validationSchema: schema,
    onSubmit: async (values) => {
      await fetch('/api/register', {
        method: 'POST',
        body: JSON.stringify(values),
      });
    },
  });

  return (
    <CraftForm form={form}>
      <CraftTextField name="name" label="Name" />
      <CraftTextField name="email" label="Email" type="email" />
      <CraftSubmitButton>Submit</CraftSubmitButton>
    </CraftForm>
  );
}
```

---

## 💡 Why Zod?

Zod is the **default and recommended** validation engine because:

- **TypeScript-first** — schemas double as type definitions
- **Zero dependencies** — small bundle, fast parsing
- **Expressive API** — `.email()`, `.min()`, `.regex()`, `.refine()` all built-in
- **SafeParse** — never throws, returns structured error objects

That said, Formcraft's adapter pattern means you can swap to Yup, Joi, or no library at all.

---

## 🔌 Switching Validators

### Yup

```tsx
import * as yup from 'yup';

const schema = yup.object().shape({
  name: yup.string().min(2).required(),
  email: yup.string().email().required(),
});

const form = useFormcraft({
  initialValues: { name: '', email: '' },
  validationSchema: schema,
  schemaAdapter: 'yup',
  onSubmit: async (values) => { /* ... */ },
});
```

### Joi

```tsx
import Joi from 'joi';

const schema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email({ tlds: false }).required(),
});

const form = useFormcraft({
  initialValues: { name: '', email: '' },
  validationSchema: schema,
  schemaAdapter: 'joi',
  onSubmit: async (values) => { /* ... */ },
});
```

### Built-in (no dependency)

```tsx
const form = useFormcraft({
  initialValues: { name: '', email: '' },
  schemaAdapter: 'built-in',
  validationRules: {
    name:  [{ type: 'required', message: 'Name is required' }],
    email: [
      { type: 'required', message: 'Email is required' },
      { type: 'email', message: 'Invalid email format' },
    ],
  },
  onSubmit: async (values) => { /* ... */ },
});
```

---

## 📐 API Reference

### `useFormcraft(config)` Returns

| Property | Type | Description |
|---|---|---|
| `values` | `Record<string, any>` | Current form values |
| `errors` | `Record<string, string>` | Field-level error messages |
| `touched` | `Record<string, boolean>` | Fields the user has interacted with |
| `isSubmitting` | `boolean` | `true` while `onSubmit` is pending |
| `isValid` | `boolean` | `true` when no validation errors exist |
| `isDirty` | `boolean` | `true` when values differ from initial |
| `submitError` | `string \| null` | Form-level error message |
| `handleSubmit` | `(e?) => void` | Submit handler with loading/error management |
| `resetForm` | `() => void` | Reset to initial values |
| `setFieldValue` | `(name, value) => void` | Programmatic value update |
| `setFieldError` | `(name, message) => void` | Inject server-side field error |
| `register` | `(name) => FieldRegisterProps` | Connect a field to form state |

### Config Options

| Option | Type | Default | Description |
|---|---|---|---|
| `initialValues` | `Record<string, any>` | *required* | Initial form values |
| `validationSchema` | `any` | — | Schema for Zod/Yup/Joi |
| `schemaAdapter` | `'zod' \| 'yup' \| 'joi' \| 'built-in'` | `'zod'` | Validation engine |
| `validationMode` | `'onChange' \| 'onBlur' \| 'onSubmit'` | `'onBlur'` | When to validate |
| `validationRules` | `Record<string, Rule[]>` | — | Rules for built-in adapter |
| `onSubmit` | `(values, helpers) => Promise<void>` | *required* | Async submit handler |

---

## 🧩 Field Components

All field components auto-connect to the form via `<CraftForm>` context.

### `<CraftTextField />`

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | *required* | Field name |
| `label` | `string` | *required* | Input label |
| `type` | `'text' \| 'email' \| 'password' \| 'number' \| 'textarea'` | `'text'` | Input type |
| `placeholder` | `string` | — | Placeholder text |
| `disabled` | `boolean` | `false` | Disabled state |
| `required` | `boolean` | `false` | Show required asterisk |
| `multiline` | `boolean` | `false` | Multiline textarea |
| `rows` | `number` | `4` | Textarea rows |

### `<CraftDatePicker />`

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | *required* | Field name |
| `label` | `string` | *required* | Picker label |
| `minDate` | `Date` | — | Earliest selectable date |
| `maxDate` | `Date` | — | Latest selectable date |
| `disabled` | `boolean` | `false` | Disabled state |

### `<CraftSelect />`

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | *required* | Field name |
| `label` | `string` | *required* | Select label |
| `options` | `SelectOption[]` | *required* | Options to select from |
| `disabled` | `boolean` | `false` | Disabled state |

### `<CraftMultiSelect />`

Same props as `<CraftSelect />`. Value is always an array.

### `<CraftDropdown />`

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | *required* | Field name |
| `label` | `string` | *required* | Dropdown label |
| `options` | `SelectOption[]` | *required* | Options |
| `loading` | `boolean` | `false` | Show loading spinner |
| `disabled` | `boolean` | `false` | Disabled state |
| `onSearch` | `(query) => Promise<SelectOption[]>` | — | Async search callback |

### `<CraftCheckbox />`

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | *required* | Field name |
| `label` | `string` | *required* | Checkbox label |
| `disabled` | `boolean` | `false` | Disabled state |

### `<CraftCheckboxGroup />`

Same options pattern as `<CraftSelect />`. Value is an array.

### `<CraftRadioGroup />`

Same options pattern as `<CraftSelect />`. Value is a single string.

### `<CraftSwitch />`

Same props as `<CraftCheckbox />`. Stores boolean.

### `<CraftSubmitButton />`

Shows `<CircularProgress />` while `isSubmitting` is `true`.

### `<CraftFormAlert />`

Displays `submitError` in a MUI `<Alert severity="error">`.

---

## 🔥 Handling Server Errors

```tsx
const form = useFormcraft({
  // ...
  onSubmit: async (values, helpers) => {
    const res = await fetch('/api/register', {
      method: 'POST',
      body: JSON.stringify(values),
    });

    if (!res.ok) {
      const data = await res.json();

      // Inject field-level errors from the server
      Object.entries(data.fieldErrors ?? {}).forEach(([field, msg]) => {
        helpers.setFieldError(field, msg as string);
      });

      // Set form-level error
      helpers.setSubmitError(data.message ?? 'Something went wrong.');
      return;
    }

    helpers.resetForm();
  },
});
```

---

## 🧪 Validation Adapter API

Write a custom adapter by implementing the `ValidationAdapter` interface:

```tsx
import { ValidationAdapter } from 'formcraft';

const myAdapter: ValidationAdapter = {
  validate: async (schema, values) => {
    // Return { fieldName: 'error message', ... }
    // Return {} if all valid
    return {};
  },

  validateField: async (schema, field, value, allValues) => {
    // Return error string or null
    return null;
  },
};
```

---

## 🏗️ Project Structure

```
formcraft/
├── src/
│   ├── core/
│   │   ├── useFormcraft.ts          # Main hook
│   │   ├── FormcraftContext.tsx     # React context + provider
│   │   ├── useField.ts              # Per-field hook
│   │   └── adapters/
│   │       ├── types.ts             # ValidationAdapter interface
│   │       ├── zodAdapter.ts
│   │       ├── yupAdapter.ts
│   │       ├── joiAdapter.ts
│   │       └── builtInAdapter.ts
│   ├── components/
│   │   ├── CraftForm.tsx
│   │   ├── CraftSubmitButton.tsx
│   │   ├── CraftFormAlert.tsx
│   │   └── fields/                  # 9 field components
│   ├── types/index.ts
│   └── index.ts                     # Public exports
├── demo/                            # Vite demo app
├── package.json
├── tsconfig.json
└── tsup.config.ts
```

---

## 📄 License

MIT
