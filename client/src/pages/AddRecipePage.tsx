import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { createRecipe } from '../services/recipeService';
import RecipeForm from '../components/RecipeForm';

function AddRecipePage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleCreateRecipe = async (formData: FormData) => {
    setIsSubmitting(true);
    try {
      const created = await createRecipe(formData);
      toast.success('Recipe created successfully!');
      navigate(`/recipes/${created._id}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to create recipe');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to recipes</span>
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="font-serif-display text-3xl sm:text-4xl font-bold text-stone-900">
          Add a New Recipe
        </h1>
        <p className="text-sm sm:text-base text-stone-600 mt-2">
          Share your dish with clear ingredients, timings, and step-by-step instructions.
        </p>
      </div>

      <RecipeForm
        onSubmit={handleCreateRecipe}
        isSubmitting={isSubmitting}
        submitLabel="Publish Recipe"
      />
    </div>
  );
}

export default AddRecipePage;

