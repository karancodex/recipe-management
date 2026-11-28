export const RECIPE_CATEGORIES = [
  'All',
  'Breakfast',
  'Lunch',
  'Dinner',
  'Dessert',
  'Snack',
  'Soup',
  'Salad',
  'Beverage',
] as const;

export const RECIPE_CUISINES = [
  'All',
  'Indian',
  'Italian',
  'Mexican',
  'Japanese',
  'Mediterranean',
  'Thai',
  'Chinese',
  'American',
  'French',
] as const;

export const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
] as const;

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export function formatMinutes(minutes: number): string {
  const total = Number(minutes) || 0;
  if (total < 60) return `${total} min`;
  const hrs = Math.floor(total / 60);
  const mins = total % 60;
  return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
}

