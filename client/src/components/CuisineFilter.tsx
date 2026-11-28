import { RECIPE_CUISINES } from '../utils/constants';

interface CuisineFilterProps {
  selectedCuisine: string;
  onSelectCuisine: (cuisine: string) => void;
}

function CuisineFilter({ selectedCuisine, onSelectCuisine }: CuisineFilterProps) {
  return (
    <div className="sm:w-48">
      <select
        value={selectedCuisine}
        onChange={(e) => onSelectCuisine(e.target.value)}
        aria-label="Filter by cuisine"
        className="w-full px-3.5 py-2.5 bg-white border border-stone-200 rounded-xl text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-orange-700/20 focus:border-orange-700 transition-colors cursor-pointer"
      >
        {RECIPE_CUISINES.map((cuisine) => (
          <option key={cuisine} value={cuisine}>
            {cuisine === 'All' ? 'All Cuisines' : cuisine}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CuisineFilter;

