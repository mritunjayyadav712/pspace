export default function CatalogHeader({
  title,
  countText,
  addButtonLabel = 'Add Item',
  onAddClick,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  filters,
  activeFilter,
  onFilterChange,
  filterAriaLabel,
}) {
  return (
    <header className="flex flex-col gap-gutter-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div className="flex items-baseline gap-gutter-md">
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface">
            {title}
          </h1>
          <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
            {countText}
          </span>
        </div>

        <button
          type="button"
          onClick={onAddClick}
          className="inline-flex items-center justify-center gap-gutter-sm rounded px-gutter-md py-gutter-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add
          </span>
          <span className="font-label text-label-lg">{addButtonLabel}</span>
        </button>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <label className="w-full md:w-80">
          <span className="sr-only font-label text-label-lg">{searchPlaceholder}</span>
          <div className="relative flex items-center">
            <span
              className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant/60 pl-9 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant shadow-[0_2px_8px_rgba(26,28,30,0.03)] focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-state-change"
            />
          </div>
        </label>

        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label={filterAriaLabel}>
          {filters.map((filter) => {
            const isSelected = activeFilter === filter.value
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onFilterChange(filter.value)}
                className={`px-gutter-md py-1.5 rounded-full transition-colors duration-state-change ease-state-change ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant/50 hover:bg-light-surface-container hover:text-light-on-surface'
                }`}
              >
                <span className="font-label text-label-lg">{filter.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </header>
  )
}
