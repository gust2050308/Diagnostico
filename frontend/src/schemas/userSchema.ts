import { z } from 'zod';

export const userSchema = z.object({
  email: z.string().min(1, 'El email es requerido').email('Email inválido'),
  name: z.string().optional(),
  age: z.preprocess(
    (val) => (val === '' || val === undefined || val === null ? undefined : Number(val)),
    z.number().int().min(1, 'La edad debe ser positiva').optional(),
  ),
  telephone: z.string().optional(),
});

export type UserFormValues = z.infer<typeof userSchema>;
