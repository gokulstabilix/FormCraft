/**
 * RegisterForm — Full demo showcasing ALL Formcraft field components
 * with Zod validation, simulated API delay, and server error injection.
 */

import React, { useState } from 'react';
import { z } from 'zod';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import Fade from '@mui/material/Fade';

import {
  useFormcraft,
  CraftForm,
  CraftTextField,
  CraftDatePicker,
  CraftSelect,
  CraftMultiSelect,
  CraftDropdown,
  CraftCheckbox,
  CraftCheckboxGroup,
  CraftRadioGroup,
  CraftSwitch,
  CraftSubmitButton,
  CraftFormAlert,
} from 'formcraft';

// ─── Zod Schema ──────────────────────────────────────────────────────

const schema = z.object({
  name: z.string().min(2, 'Min 2 characters'),
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Min 8 characters'),
  birthdate: z.date({ invalid_type_error: 'Please select a date' }).nullable(),
  role: z.enum(['admin', 'user', 'guest'], {
    errorMap: () => ({ message: 'Please select a role' }),
  }),
  tags: z.array(z.string()).min(1, 'Pick at least one tag'),
  country: z.string().min(1, 'Country is required'),
  permissions: z.array(z.string()),
  newsletter: z.boolean(),
  plan: z.enum(['free', 'pro', 'enterprise'], {
    errorMap: () => ({ message: 'Please select a plan' }),
  }),
  notifications: z.boolean(),
  agreed: z.literal(true, {
    errorMap: () => ({ message: 'You must accept the terms' }),
  }),
});

// ─── Options ─────────────────────────────────────────────────────────

const roleOptions = [
  { value: 'admin', label: 'Admin' },
  { value: 'user', label: 'User' },
  { value: 'guest', label: 'Guest' },
];

const tagOptions = [
  { value: 'react', label: 'React' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'nodejs', label: 'Node.js' },
  { value: 'graphql', label: 'GraphQL' },
  { value: 'nextjs', label: 'Next.js' },
];

const countryOptions = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'jp', label: 'Japan' },
  { value: 'in', label: 'India' },
  { value: 'br', label: 'Brazil' },
];

const permissionOptions = [
  { value: 'read', label: 'Read' },
  { value: 'write', label: 'Write' },
  { value: 'delete', label: 'Delete' },
  { value: 'admin', label: 'Admin Access' },
];

const planOptions = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro — $9/mo' },
  { value: 'enterprise', label: 'Enterprise — $49/mo' },
];

// ─── Component ───────────────────────────────────────────────────────

export default function RegisterForm() {
  const [submitted, setSubmitted] = useState(false);

  const form = useFormcraft({
    initialValues: {
      name: '',
      email: '',
      password: '',
      birthdate: null,
      role: '',
      tags: [],
      country: '',
      permissions: [],
      newsletter: false,
      plan: '',
      notifications: true,
      agreed: false,
    },
    validationSchema: schema,
    schemaAdapter: 'zod',
    validationMode: 'onBlur',
    onSubmit: async (values, helpers) => {

      console.log("Submit Values", values);

      // Simulate 2s API delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Simulate a server error on the email field
      if (values.email === 'taken@example.com') {
        helpers.setFieldError('email', 'This email is already registered');
        helpers.setSubmitError('Registration failed. Please fix the errors above.');
        return;
      }

      // Simulate a generic server error for demo purposes
      helpers.setSubmitError('Server error: Registration endpoint is a demo stub.');
      setSubmitted(true);
    },
  });

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 6,
        px: 2,
        background: 'linear-gradient(135deg, #0A0E1A 0%, #1A1040 50%, #0A0E1A 100%)',
      }}
    >
      <Fade in timeout={800}>
        <Paper
          elevation={24}
          sx={{
            maxWidth: 620,
            width: '100%',
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            background: 'linear-gradient(145deg, rgba(18,24,41,0.95) 0%, rgba(26,16,64,0.8) 100%)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(124,77,255,0.15)',
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(90deg, #7C4DFF, #00E5FF)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1,
              }}
            >
              Formcraft Demo
            </Typography>
            <Typography variant="body1" sx={{ color: 'grey.400' }}>
              Craft forms that just work — every field component in action.
            </Typography>
            <Chip
              label="Zod Validation · onBlur Mode"
              size="small"
              sx={{ mt: 1.5, bgcolor: 'rgba(124,77,255,0.15)', color: '#B388FF' }}
            />
          </Box>

          <CraftForm form={form}>
            <CraftFormAlert />

            {/* Section: Account */}
            <SectionTitle title="Account Information" />
            <CraftTextField name="name" label="Full Name" required />
            <CraftTextField name="email" label="Email Address" type="email" required />
            <CraftTextField name="password" label="Password" type="password" required />
            <CraftDatePicker name="birthdate" label="Date of Birth" maxDate={new Date()} />

            <Divider sx={{ my: 3, borderColor: 'rgba(124,77,255,0.15)' }} />

            {/* Section: Role & Tags */}
            <SectionTitle title="Role & Interests" />
            <CraftSelect name="role" label="Role" options={roleOptions} />
            <CraftMultiSelect name="tags" label="Technology Tags" options={tagOptions} />
            <CraftDropdown name="country" label="Country" options={countryOptions} />

            <Divider sx={{ my: 3, borderColor: 'rgba(124,77,255,0.15)' }} />

            {/* Section: Permissions */}
            <SectionTitle title="Permissions & Plan" />
            <CraftCheckboxGroup name="permissions" label="Permissions" options={permissionOptions} />
            <CraftRadioGroup name="plan" label="Subscription Plan" options={planOptions} />

            <Divider sx={{ my: 3, borderColor: 'rgba(124,77,255,0.15)' }} />

            {/* Section: Preferences */}
            <SectionTitle title="Preferences" />
            <CraftSwitch name="notifications" label="Enable push notifications" />
            <CraftCheckbox name="newsletter" label="Subscribe to newsletter" />
            <CraftCheckbox name="agreed" label="I agree to the Terms & Conditions" />

            {/* Submit */}
            <Box sx={{ mt: 3 }}>
              <CraftSubmitButton>Create Account</CraftSubmitButton>
            </Box>

            {/* Debug info */}
            <Box sx={{ mt: 3, p: 2, borderRadius: 2, bgcolor: 'rgba(0,0,0,0.3)' }}>
              <Typography variant="caption" sx={{ color: 'grey.500', fontFamily: 'monospace' }}>
                isDirty: {String(form.isDirty)} · isValid: {String(form.isValid)} · isSubmitting: {String(form.isSubmitting)}
              </Typography>
            </Box>
          </CraftForm>
        </Paper>
      </Fade>
    </Box>
  );
}

/** Section title helper */
function SectionTitle({ title }: { title: string }) {
  return (
    <Typography
      variant="overline"
      sx={{
        display: 'block',
        mb: 2,
        mt: 1,
        color: '#B388FF',
        fontWeight: 600,
        letterSpacing: 2,
        fontSize: '0.75rem',
      }}
    >
      {title}
    </Typography>
  );
}
