import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import { ErrorState, ProductSkeletonGrid } from "../components/StatusFeedback";

export default function HomePage() {
  const { products, loading, error, refetch } = useProducts();
  const { wishlist, customProducts } = useStore();

  const featuredProducts = products.slice(0, 4);

  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.category).filter(Boolean));
    return Array.from(unique).slice(0, 8);
  }, [products]);

  return (
    <div>
      <section className="hero">
        <span className="hero-tag">
          ✨ Katalog Interaktif • React + REST API
        </span>
        <h1>Belanja &amp; Kelola Katalog Produk Secara Real-Time</h1>
        <p>
          Jelajahi puluhan produk pilihan, filter kategori langsung melalui URL,
          simpan favorit Anda, atau tambahkan produk baru dengan pratinjau
          langsung.
        </p>
        <div className="hero-actions">
          <Link to="/produk" className="btn btn-hero-light">
            Jelajahi Semua Katalog →
          </Link>
          <Link to="/tambah" className="btn btn-hero-ghost">
            + Tambah Produk Lokal
          </Link>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Produk dari API</span>
          <div className="stat-value">{loading ? "..." : products.length}</div>
        </div>
        <div className="stat-card">
          <span className="stat-label">Kategori Populer</span>
          <div className="stat-value">
            {loading ? "..." : categories.length}+
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-label">Favorit Tersimpan</span>
          <div className="stat-value">{wishlist.length}</div>
        </div>
        <div className="stat-card">
          <span className="stat-label">Produk Lokal Anda</span>
          <div className="stat-value">{customProducts.length}</div>
        </div>
      </section>

      {categories.length > 0 && (
        <section>
          <div className="section-header">
            <h2>Jelajahi Berdasarkan Kategori</h2>
          </div>
          <div className="category-pills">
            {categories.map((cat) => (
              <Link
                key={cat}
                to={`/produk?category=${encodeURIComponent(cat)}`}
                className="pill"
              >
                {cat.replace(/-/g, " ")}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="section-header">
          <h2>Produk Pilihan Terbaru</h2>
          <Link
            to="/produk"
            style={{ color: "var(--primary)", fontWeight: 700 }}
          >
            Lihat Semua Produk →
          </Link>
        </div>

        {loading && <ProductSkeletonGrid count={4} />}
        {error && <ErrorState message={error} onRetry={refetch} />}

        {!loading && !error && (
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
