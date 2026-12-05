import { z } from 'zod';

export const isEmailAlreadyUsedError = (code?: string | null) =>
  code === 'AUTH_EMAIL_IN_USE';

const email = z.email('Invalid email').min(1, 'Email is required!');

// Mirrors the backend: rules apply on sign-up only, login just needs a value.
export const loginValidationSchema = z.object({
  email,
  password: z
    .string()
    .max(128, 'Too Long! Max 128 Characters')
    .min(1, 'Password is required!'),
});

export const registerValidationSchema = z.object({
  name: z
    .string()
    .trim()
    .max(100, 'Too Long! Max 100 Characters')
    .min(1, 'Name is required!'),
  email,
  password: z
    .string()
    .min(8, 'Too Short, Min 8 Characters!')
    .max(128, 'Too Long! Max 128 Characters')
    .refine(
      password =>
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/.test(password),
      {
        message:
          'Must contain lowercase, uppercase, numbers and special characters',
      }
    ),
});
