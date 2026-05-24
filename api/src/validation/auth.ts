import { z } from 'zod';

export const loginBodySchema = z.object({
  email: z
    .string()
    .min(3)
    .max(254)
    .transform(s => s.trim().toLowerCase()),
  password: z.string().min(8).max(128),
});

export type LoginBody = z.infer<typeof loginBodySchema>;
