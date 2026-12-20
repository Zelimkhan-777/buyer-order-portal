import { categories, type Category } from '@/entities/product'

interface CatalogFiltersProps {
  query: string
  category: Category
  onQueryChange: (value: string) => void
  onCategoryChange: (value: Category) => void
}

export function CatalogFilters({
  query,
  category,
  onQueryChange,
  onCategoryChange,
}: CatalogFiltersProps) {
  return (
    <div className="catalog-toolbar card">
      <label className="search-label" htmlFor="catalog-search">
        Поиск по каталогу
        <input
          id="catalog-search"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Название или диаметр товара"
        />
      </label>
      <div className="category-tabs" role="group" aria-label="Категория">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            className={category === name ? 'active' : ''}
            onClick={() => onCategoryChange(name)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
