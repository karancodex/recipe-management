import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { getRecipeById, updateRecipe } from '../services/recipeService';
import type { Recipe } from '../types/recipe';
import RecipeForm from '../components/RecipeForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorState from '../components/ErrorState';

function EditRecipePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const fetchRecipe = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError('');
    try {
      const data = await getRecipeById(id);
      setRecipe(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load recipe');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchRecipe();
  }, [fetchRecipe]);

  const handleUpdateRecipe = async (formData: FormData) => {
    if (!id) return;
    setIsSubmitting(true);
    try {
      await updateRecipe(id, formData);
      toast.success('Recipe updated successfully!');
      navigate(`/recipes/${id}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update recipe');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <LoadingSpinner label="Loading recipe for editing..." />
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-stone-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to recipes
        </Link>
        <ErrorState message={error || 'Recipe not found.'} onRetry={fetchRecipe} />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-6">
        <Link
          to={`/recipes/${id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to recipe</span>
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="font-serif-display text-3xl sm:text-4xl font-bold text-stone-900">
          Edit Recipe
        </h1>
        <p className="text-sm sm:text-base text-stone-600 mt-2">
          Update ingredients, steps, timings, or replace the recipe photo.
        </p>
      </div>

      <RecipeForm
        initialData={recipe}
        onSubmit={handleUpdateRecipe}
        isSubmitting={isSubmitting}
        submitLabel="Save Changes"
      />
    </div>
  );
}

export default EditRecipePage;

