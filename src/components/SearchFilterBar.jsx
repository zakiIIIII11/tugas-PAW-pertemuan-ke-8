export default function SearchFilterBar({
  searchValue,
  onSearchChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  categories,
  onReset,
}) {
  return (
    <div className="filter-bar">
      <div className="search-wrap">
        <input
          type="text"
          className="input"
          placeholder="Cari nama produk, merek, atau deskripsi..."
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Cari produk"
          style={{ paddingRight: "38px" }}
        />
        {searchValue && (
          <button
            type="button"
            className="search-clear"
            onClick={() => onSearchChange("")}
            title="Hapus kata kunci"
          >
            ✕
          </button>
        )}
      </div>

      <select
        className="select"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        aria-label="Filter kategori"
      >
        <option value="all">Semua Kategori</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat.replace(/-/g, " ")}
          </option>
        ))}
      </select>

      <select
        className="select"
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Urutkan produk"
      >
        <option value="default">Urutan Default</option>
        <option value="name-asc">Nama (A - Z)</option>
        <option value="name-desc">Nama (Z - A)</option>
        <option value="price-asc">Harga Termurah</option>
        <option value="price-desc">Harga Termahal</option>
        <option value="rating-desc">Rating Tertinggi</option>
      </select>

      <button type="button" className="btn btn-outline" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}
