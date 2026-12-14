export default function CatalogControls({
  query,
  category,
  sort,
  onQueryChange,
  onCategoryChange,
  onSortChange,
  count,
}) {
  return (
    <>
      <h2 className="catalog-products__title">
        Список товаров <span className="catalog-badge">{count}</span>
      </h2>

      <div className="catalog-controls">
        <input
          type="search"
          className="filters-form__input"
          placeholder="Поиск по названию..."
          aria-label="Поиск товаров"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />

        <select
          className="filters-form__input"
          aria-label="Категория"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">Все категории</option>
          <option value="audio">Аудио</option>
          <option value="accessories">Аксессуары</option>
          <option value="wearables">Носимые устройства</option>
        </select>

        <select
          className="filters-form__input"
          aria-label="Сортировка"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="default">По умолчанию</option>
          <option value="asc">Сначала дешевле</option>
          <option value="desc">Сначала дороже</option>
          <option value="name">По названию (А–Я)</option>
        </select>
      </div>
    </>
  )
}
