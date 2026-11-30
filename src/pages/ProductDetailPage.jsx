import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useProductDetail, useProducts } from "../hooks/useProducts";
import { useStore } from "../context/StoreContext";
import { ErrorState, LoadingState } from "../components/StatusFeedback";
import ProductCard from "../components/ProductCard";
import { formatRupiah } from "../services/productService";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error, refetch } = useProductDetail(id);
  const { products: allApiProducts } = useProducts();
  const { toggleWishlist, isInWishlist, removeCustomProduct } = useStore();

  // Local State: gambar galeri aktif & jumlah estimasi beli
  const [activeImage, setActiveImage] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setActiveImage(product.images?.[0] || product.thumbnail);
      setQty(1);
    }
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return allApiProducts
      .filter(
        (item) =>
          item.category === product.category &&
          String(item.id) !== String(product.id),
      )
      .slice(0, 4);
  }, [allApiProducts, product]);

  if (loading) return <LoadingState message="Memuat detail produk..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!product) return null;

  const favorited = isInWishlist(product.id);
  const gallery = product.images?.length ? product.images : [product.thumbnail];
  const maxStock = Math.max(1, Number(product.stock ?? 10));
  const totalEstimate = formatRupiah(Number(product.price) * qty);

  const handleDeleteLocal = () => {
    removeCustomProduct(product.id);
    navigate("/produk");
  };

  return (
    <div>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Beranda</Link>
        <span>/</span>
        <Link to="/produk">Katalog</Link>
        <span>/</span>
        <Link to={`/produk?category=${encodeURIComponent(product.category)}`}>
          {product.category}
        </Link>
        <span>/</span>
        <strong style={{ color: "var(--text)" }}>{product.title}</strong>
      </nav>

      <div className="detail-grid">
        <div>
          <img
            src={activeImage || product.thumbnail}
            alt={product.title}
            className="detail-main-img"
          />
          {gallery.length > 1 && (
            <div className="thumb-list">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`thumb-btn ${activeImage === imgUrl ? "active" : ""}`}
                  onClick={() => setActiveImage(imgUrl)}
                >
                  <img src={imgUrl} alt={`${product.title} ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <span className="rating">
              ★ {Number(product.rating || 0).toFixed(1)}
            </span>
            <span
              style={{
                background: "var(--primary-soft)",
                color: "var(--primary)",
                padding: "3px 10px",
                borderRadius: "8px",
                fontSize: "0.82rem",
                fontWeight: 700,
                textTransform: "capitalize",
              }}
            >
              {product.category}
            </span>
            <span
              style={{
                background:
                  maxStock > 5 ? "var(--success-soft)" : "var(--warning-soft)",
                color: maxStock > 5 ? "var(--success)" : "var(--warning)",
                padding: "3px 10px",
                borderRadius: "8px",
                fontSize: "0.82rem",
                fontWeight: 700,
              }}
            >
              Stok: {product.stock ?? "Tersedia"}
            </span>
          </div>

          <h1 style={{ fontSize: "1.85rem", lineHeight: 1.25 }}>
            {product.title}
          </h1>
          <p style={{ color: "var(--muted)", fontSize: "0.92rem" }}>
            Merek: <strong>{product.brand || "Umum"}</strong>
          </p>

          <div
            style={{
              fontSize: "2.1rem",
              fontWeight: 800,
              color: "var(--primary)",
            }}
          >
            {formatRupiah(product.price)}
            {product.discountPercentage > 0 && (
              <span
                style={{
                  fontSize: "0.92rem",
                  color: "var(--success)",
                  marginLeft: "10px",
                }}
              >
                Hemat {product.discountPercentage}%
              </span>
            )}
          </div>

          <p style={{ lineHeight: 1.75, color: "var(--text)" }}>
            {product.description}
          </p>

          {/* Simulasi Jumlah & Estimasi Subtotal (Local State) */}
          <div
            style={{
              background: "var(--surface-alt)",
              padding: "14px 16px",
              borderRadius: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                Jumlah:
              </span>
              <div className="qty-box">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Kurangi jumlah"
                >
                  −
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(maxStock, q + 1))}
                  aria-label="Tambah jumlah"
                >
                  +
                </button>
              </div>
            </div>
            <div>
              <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
                Estimasi Subtotal:{" "}
              </span>
              <strong style={{ fontSize: "1.15rem" }}>{totalEstimate}</strong>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "6px",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              className={`btn ${favorited ? "btn-danger" : "btn-primary"}`}
              onClick={() => toggleWishlist(product)}
            >
              {favorited ? "♥ Hapus dari Favorit" : "♡ Simpan ke Favorit"}
            </button>

            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate(-1)}
            >
              ← Kembali
            </button>

            {product.isLocal && (
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDeleteLocal}
              >
                Hapus Produk Lokal
              </button>
            )}
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section style={{ marginTop: "44px" }}>
          <div className="section-header">
            <h2>Produk Serupa di Kategori Ini</h2>
          </div>
          <div className="product-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
