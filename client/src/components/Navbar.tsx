import { Link, useLocation } from 'react-router-dom';
import { Plus, UtensilsCrossed } from 'lucide-react';

function Navbar() {
  const location = useLocation();
  const isCreatePage = location.pathname === '/recipes/new';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-stone-900 hover:opacity-85 transition-opacity"
        >
          <span className="w-9 h-9 rounded-xl bg-orange-700 text-white flex items-center justify-center shadow-xs">
            <UtensilsCrossed className="w-5 h-5" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-serif-display text-xl font-bold tracking-tight">
              Savora
            </span>
            <span className="text-[11px] uppercase tracking-widest text-stone-500 hidden sm:block">
              Kitchen Journal
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-5">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors hidden sm:inline-block ${
              location.pathname === '/'
                ? 'text-orange-700'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            All Recipes
          </Link>

          {!isCreatePage && (
            <Link
              to="/recipes/new"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-orange-700 hover:bg-orange-800 text-white text-sm font-medium shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Recipe</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

