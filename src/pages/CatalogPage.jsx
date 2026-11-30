import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { useDebounce } from "../hooks/useDebounce";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import SearchFilterBar from "../components/SearchFilterBar";
import Pagination from "../components/Pagination";
import {
  EmptyState,
  ErrorState,
  ProductSkeletonGrid,
} from "../components/StatusFeedback";

const ITEMS_PER_PAGE = 8;

export default function CatalogPage() {
  const { products: apiProducts, loading, error, refetch } = useProducts();
  const { customProducts } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const queryParam = searchParams.get("q") || "";
  const categoryParam = searchParams.get("category") || "all";
  const sortParam = searchParams.get("sort") || "default";
  const pageParam = Math.max(1, Number(searchParams.get("page")) || 1);

  const [searchInput, setSearchInput] = useState(queryParam);
  const debouncedSearch = useDebounce(searchInput, 350);

  useEffect(() => {
    const trimmed = debouncedSearch.trim();
    if (trimmed === queryParam) return;

    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (trimmed) {
        next.set("q", trimmed);
      } else {
        next.delete("q");
      }
      next.set("page", "1");
      return next;
    });
  }, [debouncedSearch, queryParam, setSearchParams]);

  const allProducts = useMemo(() => {
    return [...customProducts, ...apiProducts];
  }, [customProducts, apiProducts]);

  const categories = useMemo(() => {
    const unique = new Set(allProducts.map((p) => p.category).filter(Boolean));
    return Array.from(unique).sort();
  }, [allProducts]);

  const filteredAndSorted = useMemo(() => {
    let result = [...allProducts];

    if (queryParam) {
      const keyword = queryParam.toLowerCase();
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(keyword) ||
          item.description.toLowerCase().includes(keyword) ||
          (item.brand || "").toLowerCase().includes(keyword),
      );
    }

    if (categoryParam !== "all") {
      result = result.filter((item) => item.category === categoryParam);
    }

    switch (sortParam) {
      case "name-asc":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "name-desc":
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "price-asc":
        result.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case "price-desc":
        result.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case "rating-desc":
        result.sort((a, b) => Number(b.rating) - Number(a.rating));
        break;
      default:
        break;
    }

    return result;
  }, [allProducts, queryParam, categoryParam, sortParam]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSorted.length / ITEMS_PER_PAGE),
  );
  const safePage = Math.min(pageParam, totalPages);
  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredAndSorted.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredAndSorted, safePage]);

  const updateUrlParam = (key, value) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (!value || value === "all" || value === "default") {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
      if (key !== "page") {
        next.set("page", "1");
      }
      return next;
    });
  };

  const handleReset = () => {
    setSearchInput("");
    setSearchParams({});
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h1>Katalog Produk</h1>
          <p style={{ color: "var(--muted)" }}>
            Menampilkan <strong>{filteredAndSorted.length}</strong> produk
            tersedia
            {categoryParam !== "all" ? ` • Kategori: ${categoryParam}` : ""}
          </p>
        </div>
      </div>

      <SearchFilterBar
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        category={categoryParam}
        onCategoryChange={(val) => updateUrlParam("category", val)}
        sort={sortParam}
        onSortChange={(val) => updateUrlParam("sort", val)}
        categories={categories}
        onReset={handleReset}
      />

      {loading && <ProductSkeletonGrid count={8} />}
      {error && <ErrorState message={error} onRetry={refetch} />}

      {!loading && !error && paginatedProducts.length === 0 && (
        <EmptyState
          title="Produk Tidak Ditemukan"
          description="Tidak ada produk yang cocok dengan pencarian atau filter Anda."
          actionLabel="Reset Pencarian & Filter"
          onAction={handleReset}
        />
      )}

      {!loading && !error && paginatedProducts.length > 0 && (
        <>
          <div className="product-grid">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={(page) => updateUrlParam("page", page)}
          />
        </>
      )}
    </div>
  );
}
