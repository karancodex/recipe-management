import { Plus, Trash2 } from 'lucide-react';
import type {
  FieldArrayWithId,
  FieldErrors,
  UseFieldArrayAppend,
  UseFieldArrayRemove,
  UseFormRegister,
} from 'react-hook-form';
import type { RecipeFormValues } from '../utils/recipeSchema';

interface InstructionFieldsProps {
  fields: FieldArrayWithId<RecipeFormValues, 'instructions', 'id'>[];
  append: UseFieldArrayAppend<RecipeFormValues, 'instructions'>;
  remove: UseFieldArrayRemove;
  register: UseFormRegister<RecipeFormValues>;
  errors: FieldErrors<RecipeFormValues>;
}

function InstructionFields({
  fields,
  append,
  remove,
  register,
  errors,
}: InstructionFieldsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-stone-900">
            Cooking Instructions <span className="text-red-600">*</span>
          </h3>
          <p className="text-xs text-stone-500">
            Break down the recipe into clear, sequential steps.
          </p>
        </div>
        <button
          type="button"
          onClick={() => append({ description: '' })}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-800 text-xs font-semibold transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 text-orange-700" />
          <span>Add Step</span>
        </button>
      </div>

      {errors.instructions?.root?.message && (
        <p className="text-xs text-red-600 font-medium">
          {errors.instructions.root.message}
        </p>
      )}

      <div className="space-y-3">
        {fields.map((field, index) => {
          const stepError = errors.instructions?.[index]?.description;
          return (
            <div
              key={field.id}
              className="flex items-start gap-3 bg-stone-50/70 p-3.5 rounded-xl border border-stone-200/70"
            >
              <span className="w-7 h-7 rounded-full bg-orange-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-1">
                {index + 1}
              </span>

              <div className="flex-1">
                <textarea
                  rows={2}
                  placeholder={`Describe step ${index + 1}...`}
                  {...register(`instructions.${index}.description`)}
                  className="w-full px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-700/20 focus:border-orange-700 resize-y"
                />
                {stepError && (
                  <p className="text-xs text-red-600 mt-1">{stepError.message}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => remove(index)}
                disabled={fields.length === 1}
                aria-label={`Remove step ${index + 1}`}
                className="p-2 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed mt-0.5"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default InstructionFields;

