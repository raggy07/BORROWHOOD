import { CATEGORIES } from '../data/catalog';
import { GearCategory, GearItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface ExploreSectionProps {
  items: GearItem[];
  totalCatalogCount: number;
  activeCategory: 'All' | GearCategory;
  onCategoryChange: (category: 'All' | GearCategory) => void;
  maxPrice: number;
  onMaxPriceChange: (price: number) => void;
  searchQuery: string;
  onResetFilters: () => void;
  onCheckDates: (item: GearItem) => void;
}

export function ExploreSection({
  items,
  totalCatalogCount,
  activeCategory,
  onCategoryChange,
  maxPrice,
  onMaxPriceChange,
  searchQuery,
  onResetFilters,
  onCheckDates,
}: ExploreSectionProps) {
  return (
    <section
      id="explore"
      className="max-w-7xl mx-auto w-full px-page-margin-mobile md:px-page-margin md:py-section-sm md:border-t md:border-light-outline-variant"
    >
      <div className="flex flex-col gap-gutter-md md:gap-gutter-lg">
        {/* Header & Max Price Filter */}
        <div className="flex items-center md:items-end justify-between gap-gutter-sm md:gap-gutter-lg">
          <div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              <span className="md:hidden">Illustrative Rentals</span>
              <span className="hidden md:inline">Illustrative Rentals Nearby</span>
            </h2>
            <p className="hidden md:block font-body text-body-md text-light-on-surface-variant">
              Filter fictional demonstration inventory by category or maximum daily rate.
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm shrink-0">
            <label
              htmlFor="price-filter"
              className="hidden md:inline font-label text-label-md text-light-on-surface-variant"
            >
              Max price:
            </label>
            <select
              id="price-filter"
              aria-label="Max daily price"
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(Number(e.target.value))}
              className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md px-gutter-md py-gutter-xs focus:border-light-primary focus:ring-0 focus:outline-none cursor-pointer"
            >
              <option value={10000}>Any price</option>
              <option value={250}>Up to ₹250/day</option>
              <option value={450}>Up to ₹450/day</option>
              <option value={600}>Up to ₹600/day</option>
            </select>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div
          className="flex items-center gap-gutter-xs md:gap-gutter-sm overflow-x-auto md:flex-wrap pb-gutter-xs md:pb-0"
          role="group"
          aria-label="Filter by category"
        >
          <button
            type="button"
            aria-pressed={activeCategory === 'All'}
            onClick={() => onCategoryChange('All')}
            className={`shrink-0 inline-flex items-center gap-gutter-xs rounded-full border px-gutter-md py-gutter-xs font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
              activeCategory === 'All'
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
            }`}
          >
            <span className="md:hidden">All ({totalCatalogCount})</span>
            <span className="hidden md:inline">All Categories ({totalCatalogCount})</span>
          </button>

          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onCategoryChange(category)}
                className={`shrink-0 inline-flex items-center gap-gutter-xs rounded-full border px-gutter-md py-gutter-xs font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Active Search Pill Bar (only visible if user searched) */}
        {searchQuery.trim() !== '' && (
          <div className="flex items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm rounded-lg bg-light-surface-container-low border border-light-outline-variant">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Showing {items.length} result{items.length === 1 ? '' : 's'} for{' '}
              <span className="font-semibold text-light-on-surface">&ldquo;{searchQuery}&rdquo;</span>
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="font-label text-label-md text-light-on-surface underline hover:opacity-75 cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Product Cards Grid */}
        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
            {items.map((item) => (
              <article
                key={item.id}
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between h-full hover:border-light-primary transition-colors duration-state-change"
              >
                <div>
                  <div className="aspect-[4/3] bg-light-surface-container-low overflow-hidden">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-200 hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-gutter-md flex flex-col gap-gutter-xs">
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {item.title}
                      </h3>
                      <span className="font-label text-label-sm bg-electric-lime text-on-electric-lime px-gutter-sm py-gutter-xs rounded-full shrink-0 tabular-nums whitespace-nowrap">
                        {item.trustScore} Trust
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {item.category} • {item.isUserListed ? 'Your Listing' : 'Illustrative'}
                    </p>
                    <p className="hidden md:block font-body text-body-md text-light-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
                <footer className="px-gutter-md pb-gutter-md pt-gutter-sm border-t border-light-surface-container-low flex items-center justify-between gap-gutter-sm">
                  <div className="flex items-baseline gap-gutter-xs">
                    <span className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                      ₹{item.dailyRate.toLocaleString('en-IN')}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      /day
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCheckDates(item)}
                    className="rounded-full bg-light-primary text-light-on-primary px-gutter-md py-gutter-xs font-label text-label-md hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap cursor-pointer"
                  >
                    Check Dates
                  </button>
                </footer>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-gutter-xl text-center flex flex-col items-center gap-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg">
            <p className="font-body text-body-md text-light-on-surface-variant">
              No illustrative listings match that filter. Try clearing the search or raising the daily price limit.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-xs font-label text-label-md hover:opacity-90 transition-opacity cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
