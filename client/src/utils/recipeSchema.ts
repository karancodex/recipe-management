import { z } from 'zod';

export const recipeFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Title must be at least 3 characters')
    .max(140, 'Title cannot exceed 140 characters'),
  description: z
    .string()
    .trim()
    .min(10, 'Description must be at least 10 characters')
    .max(1500, 'Description cannot exceed 1500 characters'),
  cuisine: z.string().trim().min(1, 'Please select a cuisine'),
  category: z.string().trim().min(1, 'Please select a category'),
  preparationTime: z.coerce
    .number({ invalid_type_error: 'Enter a valid number' })
    .min(0, 'Cannot be negative')
    .max(1440, 'Cannot exceed 1440 minutes'),
  cookingTime: z.coerce
    .number({ invalid_type_error: 'Enter a valid number' })
    .min(0, 'Cannot be negative')
    .max(1440, 'Cannot exceed 1440 minutes'),
  servings: z.coerce
    .number({ invalid_type_error: 'Enter a valid number' })
    .min(1, 'Must serve at least 1 person')
    .max(100, 'Cannot exceed 100 servings'),
  ingredients: z
    .array(
      z.object({
        name: z.string().trim().min(1, 'Ingredient name is required'),
        quantity: z.string().trim().min(1, 'Quantity is required'),
        unit: z.string().trim().optional().default(''),
      })
    )
    .min(1, 'At least one ingredient is required'),
  instructions: z
    .array(
      z.object({
        description: z.string().trim().min(3, 'Step description is required'),
      })
    )
    .min(1, 'At least one cooking instruction is required'),
});

export type RecipeFormValues = z.infer<typeof recipeFormSchema>;

