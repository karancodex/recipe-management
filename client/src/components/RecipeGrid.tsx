import RecipeCard from './RecipeCard';
import type { Recipe } from '../types/recipe';

interface RecipeGridProps {
  recipes: Recipe[];
  onDeleteClick: (recipe: Recipe) => void;
}

function RecipeGrid({ recipes, onDeleteClick }: RecipeGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe._id}
          recipe={recipe}
          onDeleteClick={onDeleteClick}
        />
      ))}
    </div>
  );
}

export default RecipeGrid;

