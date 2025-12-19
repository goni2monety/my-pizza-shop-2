import { z } from 'zod';

export const checkoutFormSchema = z.object({
  firstName: z.string().min(2, { message: 'ім\'я має містити не менше 2-х символів' }),
  lastName: z.string().min(2, { message: 'Фамілія має містити не менше 2-х символів' }),
  email: z.string().email({ message: 'Введіть коректну пошту' }),
  phone: z.string().min(10, { message: 'Введіть коректний номер телефону' }),
  address: z.string().min(5, { message: 'Введіть коректний адресу' }),
  comment: z.string().optional(),
});

export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;
