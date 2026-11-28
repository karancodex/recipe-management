import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Check,
  Clock,
  Flame,
  Pencil,
  Timer,
  Trash2,
  Users,
} from 'lucide-react';
import { deleteRecipe, getRecipeById } from '../services/recipeService';
import { formatMinutes } from '../utils/constants';
import type { Recipe } from '../types/recipe';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorState from '../components/ErrorState';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';

function RecipeDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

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

  const toggleIngredient = (index: number) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleConfirmDelete = async () => {
    if (!recipe) return;
    setIsDeleting(true);
    try {
      await deleteRecipe(recipe._id);
      toast.success(`"${recipe.title}" deleted successfully`);
      navigate('/');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete recipe');
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <LoadingSpinner label="Loading recipe details..." />
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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

  const totalTime = (recipe.preparationTime || 0) + (recipe.cookingTime || 0);

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all recipes</span>
        </Link>
      </div>

      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-stone-900 text-white">
              {recipe.cuisine}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-800">
              {recipe.category}
            </span>
          </div>

          <h1 className="font-serif-display text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
            {recipe.title}
          </h1>

          <p className="text-base text-stone-600 leading-relaxed">
            {recipe.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={`/recipes/${recipe._id}/edit`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-stone-300 bg-white hover:bg-stone-50 text-stone-800 text-sm font-medium transition-colors"
            >
              <Pencil className="w-4 h-4" />
              <span>Edit Recipe</span>
            </Link>
            <button
              type="button"
              onClick={() => setShowDeleteModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-sm font-medium transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Recipe</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-stone-200/80 bg-stone-100 shadow-sm">
            <img
              src={recipe.imageUrl}
              alt={recipe.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10">
        <div className="bg-white rounded-2xl border border-stone-200/80 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-stone-500">Prep Time</p>
            <p className="text-sm font-semibold text-stone-900">
              {formatMinutes(recipe.preparationTime)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-700 flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-stone-500">Cook Time</p>
            <p className="text-sm font-semibold text-stone-900">
              {formatMinutes(recipe.cookingTime)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center shrink-0">
            <Timer className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-stone-500">Total Time</p>
            <p className="text-sm font-semibold text-stone-900">
              {formatMinutes(totalTime)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-stone-500">Servings</p>
            <p className="text-sm font-semibold text-stone-900">
              {recipe.servings} {recipe.servings === 1 ? 'serving' : 'servings'}
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 sticky top-24">
            <h2 className="font-serif-display text-2xl font-semibold text-stone-900 mb-1">
              Ingredients
            </h2>
            <p className="text-xs text-stone-500 mb-5">
              Tap an ingredient to check it off while cooking.
            </p>

            <ul className="space-y-2.5">
              {recipe.ingredients.map((item, index) => {
                const isChecked = Boolean(checkedIngredients[index]);
                return (
                  <li key={`${item.name}-${index}`}>
                    <button
                      type="button"
                      onClick={() => toggleIngredient(index)}
                      className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isChecked
                          ? 'bg-stone-50 text-stone-400'
                          : 'hover:bg-stone-50 text-stone-800'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isChecked
                            ? 'bg-orange-700 border-orange-700 text-white'
                            : 'border-stone-300 bg-white'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <span
                        className={`text-sm leading-snug ${
                          isChecked ? 'line-through' : ''
                        }`}
                      >
                        <span className="font-semibold">
                          {item.quantity}
                          {item.unit ? ` ${item.unit}` : ''}
                        </span>{' '}
                        {item.name}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-8">
            <h2 className="font-serif-display text-2xl font-semibold text-stone-900 mb-6">
              Cooking Instructions
            </h2>

            <ol className="space-y-6">
              {recipe.instructions.map((instruction, index) => (
                <li key={`${instruction.step ?? index}-${index}`} className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-orange-700 text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {instruction.step || index + 1}
                  </span>
                  <p className="text-sm sm:text-base text-stone-700 leading-relaxed pt-1">
                    {instruction.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <ConfirmDeleteModal
        recipe={showDeleteModal ? recipe : null}
        isDeleting={isDeleting}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
      />
    </article>
  );
}

export default RecipeDetailsPage;

