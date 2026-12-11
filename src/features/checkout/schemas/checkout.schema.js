import { z } from 'zod';

export const addressSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  house: z.string().min(2, 'House / building is required'),
  street: z.string().min(2, 'Street / area is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().regex(/^\d{6}$/, 'Enter a valid 6-digit PIN code'),
  note: z.string().max(200, 'Note must be under 200 characters').optional().or(z.literal('')),
});

export const checkoutSchema = z.object({
  paymentMethod: z.enum(['COD', 'UPI_ON_DELIVERY'], { message: 'Select a payment method' }),
});

export const checkoutFormSchema = addressSchema.merge(checkoutSchema);
