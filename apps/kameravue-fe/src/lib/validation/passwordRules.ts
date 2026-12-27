import { z } from 'zod';

export const PASSWORD_REGEX = {
  lowercase: /[a-z]/,
  uppercase: /[A-Z]/,
  digit: /[0-9]/,
  special: /[@$!%*?&]/,
};

export const PASSWORD_MESSAGES = {
  lowercase: 'One lowercase letter (a-z)',
  uppercase: 'One uppercase letter (A-Z)',
  digit: 'One number (0-9)',
  special: 'One special character (@$!%*?&)',
};

export const passwordSchema = z
  .string()
  .min(8, 'At least 8 characters')
  .refine((val) => PASSWORD_REGEX.lowercase.test(val), {
    message: PASSWORD_MESSAGES.lowercase,
  })
  .refine((val) => PASSWORD_REGEX.uppercase.test(val), {
    message: PASSWORD_MESSAGES.uppercase,
  })
  .refine((val) => PASSWORD_REGEX.digit.test(val), {
    message: PASSWORD_MESSAGES.digit,
  })
  .refine((val) => PASSWORD_REGEX.special.test(val), {
    message: PASSWORD_MESSAGES.special,
  });
