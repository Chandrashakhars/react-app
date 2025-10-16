// lib/validations.ts
import { z } from 'zod';

export const studentFormSchema = z.object({
  fullName: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must not exceed 100 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name must contain only letters and spaces'),
  
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
    .max(100, 'Email must not exceed 100 characters'),
  
  phone: z
    .string()
    .regex(/^\d{10}$/, 'Phone number must be exactly 10 digits'),
  
  classId: z
    .number()
    .min(1, 'Class must be between 1 and 12')
    .max(12, 'Class must be between 1 and 12'),
  
  birthDate: z
    .string()
    .refine((date) => {
      const birthDate = new Date(date);
      const minDate = new Date('2000-01-01');
      return birthDate > minDate;
    }, 'Birth date must be after January 1, 2000'),
  
  address: z
    .string()
    .min(1, 'Address is required')
    .max(200, 'Address must not exceed 200 characters'),
  
  stateId: z
    .number()
    .min(1, 'Please select a state'),
  
  cityId: z
    .number()
    .min(1, 'Please select a city'),
});

export type StudentFormData = z.infer<typeof studentFormSchema>;