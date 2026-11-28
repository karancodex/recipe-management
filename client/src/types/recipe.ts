export interface Ingredient {
  name: string;
  quantity: string;
  unit?: string;
}

export interface Instruction {
  step?: number;
  description: string;
}

export interface Recipe {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
  cloudinaryPublicId?: string;
  cuisine: string;
  category: string;
  preparationTime: number;
  cookingTime: number;
  servings: number;
  ingredients: Ingredient[];
  instructions: Instruction[];
  createdAt?: string;
  updatedAt?: string;
}

export interface RecipeFilters {
  search?: string;
  category?: string;
  cuisine?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

