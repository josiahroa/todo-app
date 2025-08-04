import { z } from 'zod';

export const insertTodoSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  status: z.enum(['active', 'completed']).optional(),
});

export const updateTodoSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  status: z.enum(['active', 'completed']).optional(),
});

export const statusSchema = z.enum(['all', 'active', 'completed']).optional();
