import api from './api';
import type {
  ApiResponse,
  PaginatedRecipesResult,
  Recipe,
  RecipeFilters,
} from '../types/recipe';

export const getRecipes = async (
  params: RecipeFilters = {}
): Promise<PaginatedRecipesResult> => {
  const cleanParams: RecipeFilters = {};
  if (params.search?.trim()) cleanParams.search = params.search.trim();
  if (params.category && params.category !== 'All') cleanParams.category = params.category;
  if (params.cuisine && params.cuisine !== 'All') cleanParams.cuisine = params.cuisine;
  if (params.page) cleanParams.page = params.page;
  if (params.limit) cleanParams.limit = params.limit;

  const { data } = await api.get<ApiResponse<Recipe[]>>('/recipes', {
    params: cleanParams,
  });

  return {
    recipes: data.data,
    pagination: data.pagination ?? {
      total: data.data.length,
      page: params.page ?? 1,
      limit: params.limit ?? 6,
      totalPages: 1,
    },
  };
};

export const getRecipeById = async (id: string): Promise<Recipe> => {
  const { data } = await api.get<ApiResponse<Recipe>>(`/recipes/${id}`);
  return data.data;
};

export const createRecipe = async (formData: FormData): Promise<Recipe> => {
  const { data } = await api.post<ApiResponse<Recipe>>('/recipes', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.data;
};

export const updateRecipe = async (id: string, formData: FormData): Promise<Recipe> => {
  const { data } = await api.put<ApiResponse<Recipe>>(`/recipes/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.data;
};

export const deleteRecipe = async (id: string): Promise<{ id: string }> => {
  const { data } = await api.delete<ApiResponse<{ id: string }>>(`/recipes/${id}`);
  return data.data;
};

