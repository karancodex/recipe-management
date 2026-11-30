import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { deleteRecipe, getRecipes } from '../services/recipeService';
import { useDebounce } from '../hooks/useDebounce';
import type { Pagination, Recipe } from '../types/recipe';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import CuisineFilter from '../components/CuisineFilter';
import RecipeGrid from '../components/RecipeGrid';
import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';

const RECIPES_PER_PAGE = 6;

function HomePage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    total: 0,
    page: 1,
    limit: RECIPES_PER_PAGE,
    totalPages: 1,
  });
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCuisine, setSelectedCuisine] = useState<string>('All');

  const [recipeToDelete, setRecipeToDelete] = useState<Recipe | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const debouncedSearch = useDebounce(searchTerm, 350);

  const hasActiveFilters =
    Boolean(searchTerm.trim()) ||
    selectedCategory !== 'All' ||
    selectedCuisine !== 'All';

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, selectedCategory, selectedCuisine]);

  const fetchRecipes = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await getRecipes({
        search: debouncedSearch,
        category: selectedCategory,
        cuisine: selectedCuisine,
        page,
        limit: RECIPES_PER_PAGE,
      });
      setRecipes(result.recipes);
      setPagination(result.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load recipes');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, selectedCategory, selectedCuisine, page]);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedCuisine('All');
    setPage(1);
  };

  const handleConfirmDelete = async () => {
    if (!recipeToDelete) return;
    setIsDeleting(true);
    try {
      await deleteRecipe(recipeToDelete._id);
      toast.success(`"${recipeToDelete.title}" deleted successfully`);
      setRecipeToDelete(null);
      if (recipes.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        fetchRecipes();
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete recipe');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <section className="mb-10">
        <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold tracking-wide uppercase mb-3">
          Curated Recipe Collection
        </span>
        <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight max-w-2xl">
          Discover dishes worth cooking and sharing
        </h1>
        <p className="mt-3 text-base sm:text-lg text-stone-600 max-w-2xl">
          Explore tested home-cooked recipes with clear step-by-step instructions,
          exact prep times, and ingredient checklists.
        </p>
      </section>

      <section className="space-y-4 mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <CuisineFilter
            selectedCuisine={selectedCuisine}
            onSelectCuisine={setSelectedCuisine}
          />
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 text-sm font-medium transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </section>

      {!loading && !error && (
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm font-medium text-stone-600">
            Showing <span className="text-stone-900 font-semibold">{recipes.length}</span>{' '}
            of <span className="text-stone-900 font-semibold">{pagination.total}</span>{' '}
            {pagination.total === 1 ? 'recipe' : 'recipes'}
          </p>
        </div>
      )}

      {loading ? (
        <SkeletonLoader count={6} />
      ) : error ? (
        <ErrorState message={error} onRetry={fetchRecipes} />
      ) : recipes.length === 0 ? (
        <EmptyState
          hasActiveFilters={hasActiveFilters}
          onClearFilters={handleClearFilters}
        />
      ) : (
        <>
          <RecipeGrid recipes={recipes} onDeleteClick={setRecipeToDelete} />

          {pagination.totalPages > 1 && (
            <nav
              aria-label="Recipe pagination"
              className="mt-10 flex items-center justify-center gap-2"
            >
              <button
                type="button"
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                disabled={page === 1}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-sm font-medium text-stone-700 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
                  (pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setPage(pageNum)}
                      className={`w-9 h-9 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${pageNum === page
                          ? 'bg-stone-900 text-white shadow-xs'
                          : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
                        }`}
                    >
                      {pageNum}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  setPage((prev) => Math.min(pagination.totalPages, prev + 1))
                }
                disabled={page === pagination.totalPages}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-sm font-medium text-stone-700 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </nav>
          )}
        </>
      )}

      <ConfirmDeleteModal
        recipe={recipeToDelete}
        isDeleting={isDeleting}
        onCancel={() => setRecipeToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

export default HomePage;

