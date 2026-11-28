import { Plus, Trash2 } from 'lucide-react';
import type {
  FieldArrayWithId,
  FieldErrors,
  UseFieldArrayAppend,
  UseFieldArrayRemove,
  UseFormRegister,
} from 'react-hook-form';
import type { RecipeFormValues } from '../utils/recipeSchema';

interface IngredientFieldsProps {
  fields: FieldArrayWithId<RecipeFormValues, 'ingredients', 'id'>[];
  append: UseFieldArrayAppend<RecipeFormValues, 'ingredients'>;
  remove: UseFieldArrayRemove;
  register: UseFormRegister<RecipeFormValues>;
  errors: FieldErrors<RecipeFormValues>;
}

function IngredientFields({
  fields,
  append,
  remove,
  register,
  errors,
}: IngredientFieldsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-stone-900">
            Ingredients <span className="text-red-600">*</span>
          </h3>
          <p className="text-xs text-stone-500">
            Add each ingredient with its quantity and optional unit.
          </p>
        </div>
        <button
          type="button"
          onClick={() => append({ name: '', quantity: '', unit: '' })}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-800 text-xs font-semibold transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 text-orange-700" />
          <span>Add Ingredient</span>
        </button>
      </div>

      {errors.ingredients?.root?.message && (
        <p className="text-xs text-red-600 font-medium">
          {errors.ingredients.root.message}
        </p>
      )}

      <div className="space-y-3">
        {fields.map((field, index) => {
          const itemError = errors.ingredients?.[index];
          return (
            <div
              key={field.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-start bg-stone-50/70 p-3 rounded-xl border border-stone-200/70"
            >
              <div className="sm:col-span-6">
                <input
                  type="text"
                  placeholder="Ingredient name (e.g. Fresh Chhena)"
                  {...register(`ingredients.${index}.name`)}
                  className="w-full px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-700/20 focus:border-orange-700"
                />
                {itemError?.name && (
                  <p className="text-xs text-red-600 mt-1">{itemError.name.message}</p>
                )}
              </div>

              <div className="sm:col-span-3">
                <input
                  type="text"
                  placeholder="Qty (e.g. 250)"
                  {...register(`ingredients.${index}.quantity`)}
                  className="w-full px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-700/20 focus:border-orange-700"
                />
                {itemError?.quantity && (
                  <p className="text-xs text-red-600 mt-1">
                    {itemError.quantity.message}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <input
                  type="text"
                  placeholder="Unit (g, cup)"
                  {...register(`ingredients.${index}.unit`)}
                  className="w-full px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-700/20 focus:border-orange-700"
                />
              </div>

              <div className="sm:col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => remove(index)}
                  disabled={fields.length === 1}
                  aria-label={`Remove ingredient ${index + 1}`}
                  className="p-2 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default IngredientFields;

