import { Link } from 'react-router-dom';
import { BookOpen, Plus, RotateCcw } from 'lucide-react';

interface EmptyStateProps {
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

function EmptyState({ hasActiveFilters, onClearFilters }: EmptyStateProps) {
  return (
    <div className="bg-white border border-stone-200/80 rounded-2xl p-10 sm:p-14 text-center max-w-xl mx-auto">
      <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-700 flex items-center justify-center mx-auto mb-4">
        <BookOpen className="w-6 h-6" />
      </div>
      <h3 className="font-serif-display text-xl font-semibold text-stone-900 mb-2">
        {hasActiveFilters ? 'No matching recipes found' : 'No recipes in your collection yet'}
      </h3>
      <p className="text-sm text-stone-500 mb-6">
        {hasActiveFilters
          ? 'Try adjusting your search keywords, category, or cuisine filters.'
          : 'Start building your kitchen collection by adding your first recipe.'}
      </p>

      {hasActiveFilters ? (
        <button
          type="button"
          onClick={onClearFilters}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-sm font-medium transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Clear all filters
        </button>
      ) : (
        <Link
          to="/recipes/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange-700 hover:bg-orange-800 text-white text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add your first recipe
        </Link>
      )}
    </div>
  );
}

export default EmptyState;

