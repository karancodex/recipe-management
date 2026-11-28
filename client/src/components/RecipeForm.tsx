import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { recipeFormSchema, type RecipeFormValues } from '../utils/recipeSchema';
import { RECIPE_CATEGORIES, RECIPE_CUISINES } from '../utils/constants';
import type { Recipe } from '../types/recipe';
import ImageUploader from './ImageUploader';
import IngredientFields from './IngredientFields';
import InstructionFields from './InstructionFields';

const FORM_CATEGORIES = RECIPE_CATEGORIES.filter((c) => c !== 'All');
const FORM_CUISINES = RECIPE_CUISINES.filter((c) => c !== 'All');

interface RecipeFormProps {
  initialData?: Recipe | null;
  onSubmit: (formData: FormData) => Promise<void> | void;
  isSubmitting?: boolean;
  submitLabel?: string;
}

function RecipeForm({
  initialData = null,
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Save Recipe',
}: RecipeFormProps) {
  const isEditMode = Boolean(initialData);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(initialData?.imageUrl || '');
  const [imageError, setImageError] = useState<string>('');

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RecipeFormValues>({
    resolver: zodResolver(recipeFormSchema),
    defaultValues: {
      title: initialData?.title || '',
      description: initialData?.description || '',
      cuisine: initialData?.cuisine || '',
      category: initialData?.category || '',
      preparationTime: initialData?.preparationTime ?? 15,
      cookingTime: initialData?.cookingTime ?? 25,
      servings: initialData?.servings ?? 4,
      ingredients:
        initialData?.ingredients && initialData.ingredients.length > 0
          ? initialData.ingredients.map((item) => ({
              name: item.name,
              quantity: item.quantity,
              unit: item.unit || '',
            }))
          : [{ name: '', quantity: '', unit: '' }],
      instructions:
        initialData?.instructions && initialData.instructions.length > 0
          ? initialData.instructions.map((item) => ({ description: item.description }))
          : [{ description: '' }],
    },
  });

  const ingredientArray = useFieldArray({
    control,
    name: 'ingredients',
  });

  const instructionArray = useFieldArray({
    control,
    name: 'instructions',
  });

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileSelect = (file: File | null, validationError: string) => {
    if (validationError || !file) {
      setImageError(validationError);
      return;
    }

    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setImageError('');
  };

  const handleRemoveImage = () => {
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl('');
    setImageError(
      isEditMode ? 'Please select a replacement image.' : 'Recipe image is required.'
    );
  };

  const handleFormSubmit = (values: RecipeFormValues) => {
    if (!isEditMode && !selectedFile) {
      setImageError('Please upload a recipe image.');
      return;
    }

    if (isEditMode && !previewUrl && !selectedFile) {
      setImageError('Please keep an image or upload a new one.');
      return;
    }

    const formData = new FormData();
    formData.append('title', values.title);
    formData.append('description', values.description);
    formData.append('cuisine', values.cuisine);
    formData.append('category', values.category);
    formData.append('preparationTime', String(values.preparationTime));
    formData.append('cookingTime', String(values.cookingTime));
    formData.append('servings', String(values.servings));
    formData.append('ingredients', JSON.stringify(values.ingredients));
    formData.append(
      'instructions',
      JSON.stringify(
        values.instructions.map((item, idx) => ({
          step: idx + 1,
          description: item.description,
        }))
      )
    );

    if (selectedFile) {
      formData.append('image', selectedFile);
    }

    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
      className="bg-white rounded-2xl border border-stone-200/80 p-6 sm:p-8 shadow-xs space-y-8"
    >
      <ImageUploader
        previewUrl={previewUrl}
        error={imageError}
        onFileSelect={handleFileSelect}
        onRemove={handleRemoveImage}
        isEditMode={isEditMode}
      />

      <div className="space-y-5">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-stone-800 mb-1.5">
            Recipe Title <span className="text-red-600">*</span>
          </label>
          <input
            id="title"
            type="text"
            placeholder="e.g. Classic Bengali Ledikeni"
            {...register('title')}
            className="w-full px-3.5 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-700/20 focus:border-orange-700"
          />
          {errors.title && (
            <p className="text-xs text-red-600 mt-1">{errors.title.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-stone-800 mb-1.5">
            Description <span className="text-red-600">*</span>
          </label>
          <textarea
            id="description"
            rows={3}
            placeholder="Share a short story or flavor profile of this dish..."
            {...register('description')}
            className="w-full px-3.5 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-700/20 focus:border-orange-700 resize-y"
          />
          {errors.description && (
            <p className="text-xs text-red-600 mt-1">{errors.description.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cuisine" className="block text-sm font-medium text-stone-800 mb-1.5">
              Cuisine <span className="text-red-600">*</span>
            </label>
            <select
              id="cuisine"
              {...register('cuisine')}
              className="w-full px-3.5 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-700/20 focus:border-orange-700"
            >
              <option value="">Select cuisine</option>
              {FORM_CUISINES.map((cuisine) => (
                <option key={cuisine} value={cuisine}>
                  {cuisine}
                </option>
              ))}
            </select>
            {errors.cuisine && (
              <p className="text-xs text-red-600 mt-1">{errors.cuisine.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-stone-800 mb-1.5">
              Category <span className="text-red-600">*</span>
            </label>
            <select
              id="category"
              {...register('category')}
              className="w-full px-3.5 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-700/20 focus:border-orange-700"
            >
              <option value="">Select category</option>
              {FORM_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-xs text-red-600 mt-1">{errors.category.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="preparationTime" className="block text-sm font-medium text-stone-800 mb-1.5">
              Prep Time (mins) <span className="text-red-600">*</span>
            </label>
            <input
              id="preparationTime"
              type="number"
              min="0"
              {...register('preparationTime')}
              className="w-full px-3.5 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-700/20 focus:border-orange-700"
            />
            {errors.preparationTime && (
              <p className="text-xs text-red-600 mt-1">
                {errors.preparationTime.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="cookingTime" className="block text-sm font-medium text-stone-800 mb-1.5">
              Cook Time (mins) <span className="text-red-600">*</span>
            </label>
            <input
              id="cookingTime"
              type="number"
              min="0"
              {...register('cookingTime')}
              className="w-full px-3.5 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-700/20 focus:border-orange-700"
            />
            {errors.cookingTime && (
              <p className="text-xs text-red-600 mt-1">{errors.cookingTime.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="servings" className="block text-sm font-medium text-stone-800 mb-1.5">
              Servings <span className="text-red-600">*</span>
            </label>
            <input
              id="servings"
              type="number"
              min="1"
              {...register('servings')}
              className="w-full px-3.5 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-700/20 focus:border-orange-700"
            />
            {errors.servings && (
              <p className="text-xs text-red-600 mt-1">{errors.servings.message}</p>
            )}
          </div>
        </div>
      </div>

      <hr className="border-stone-200" />

      <IngredientFields
        fields={ingredientArray.fields}
        append={ingredientArray.append}
        remove={ingredientArray.remove}
        register={register}
        errors={errors}
      />

      <hr className="border-stone-200" />

      <InstructionFields
        fields={instructionArray.fields}
        append={instructionArray.append}
        remove={instructionArray.remove}
        register={register}
        errors={errors}
      />

      <div className="pt-4 border-t border-stone-200 flex items-center justify-end gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-700 hover:bg-orange-800 text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{isSubmitting ? 'Saving...' : submitLabel}</span>
        </button>
      </div>
    </form>
  );
}

export default RecipeForm;

