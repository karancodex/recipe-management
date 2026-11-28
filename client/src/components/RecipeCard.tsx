import { Link } from 'react-router-dom';
import { Clock, Flame, Pencil, Trash2, Users, ArrowRight } from 'lucide-react';
import { formatMinutes } from '../utils/constants';
import type { Recipe } from '../types/recipe';

interface RecipeCardProps {
  recipe: Recipe;
  onDeleteClick: (recipe: Recipe) => void;
}

function RecipeCard({ recipe, onDeleteClick }: RecipeCardProps) {
  return (
    <article className="group bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col">
      <Link
        to={`/recipes/${recipe._id}`}
        className="relative aspect-[16/10] overflow-hidden bg-stone-100 block"
      >
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/95 text-stone-800 shadow-xs">
            {recipe.cuisine}
          </span>
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-orange-700/95 text-white shadow-xs">
            {recipe.category}
          </span>
        </div>
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <Link to={`/recipes/${recipe._id}`} className="block mb-2">
          <h3 className="font-serif-display text-lg font-semibold text-stone-900 group-hover:text-orange-700 transition-colors line-clamp-1">
            {recipe.title}
          </h3>
        </Link>

        <p className="text-sm text-stone-600 line-clamp-2 mb-4 flex-1">
          {recipe.description}
        </p>

        <div className="grid grid-cols-3 gap-2 py-3 border-y border-stone-100 text-xs text-stone-600 mb-4">
          <div className="flex items-center gap-1.5" title="Preparation time">
            <Clock className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <span className="truncate">Prep {formatMinutes(recipe.preparationTime)}</span>
          </div>
          <div className="flex items-center gap-1.5" title="Cooking time">
            <Flame className="w-3.5 h-3.5 text-orange-600 shrink-0" />
            <span className="truncate">Cook {formatMinutes(recipe.cookingTime)}</span>
          </div>
          <div className="flex items-center gap-1.5" title="Servings">
            <Users className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <span className="truncate">
              {recipe.servings} {recipe.servings === 1 ? 'serving' : 'servings'}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <Link
            to={`/recipes/${recipe._id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-800 transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <div className="flex items-center gap-1.5">
            <Link
              to={`/recipes/${recipe._id}/edit`}
              aria-label={`Edit ${recipe.title}`}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Edit</span>
            </Link>
            <button
              type="button"
              onClick={() => onDeleteClick(recipe)}
              aria-label={`Delete ${recipe.title}`}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default RecipeCard;

