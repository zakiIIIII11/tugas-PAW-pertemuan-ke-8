import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { formatRupiah } from "../services/productService";

export default function ProductCard({ product, isPreview = false }) {
  const { toggleWishlist, isInWishlist } = useStore();
  const favorited = !isPreview && isInWishlist(product.id);

  const discount = Number(product.discountPercentage || 0);
  const price = Number(product.price || 0);
  const originalPrice =
    discount >= 5
      ? Math.round(price / (1 - discount / 100) / 1000) * 1000
      : null;

  return (
    <article className="card">
      <div className="card-img-wrap">
        <img
          src={
            product.thumbnail ||
            "https://dummyjson.com/image/400x300/2563eb/ffffff?text=Preview"
          }
          alt={product.title || "Produk"}
          className="card-img"
          loading="lazy"
        />
        <span
          className={`card-badge ${product.isLocal ? "card-badge-local" : ""}`}
        >
          {product.isLocal
            ? `Lokal • ${product.category || "Umum"}`
            : product.category || "Kategori"}
        </span>

        {discount >= 5 && (
          <span className="card-discount">-{Math.round(discount)}%</span>
        )}

        {!isPreview && (
          <button
            type="button"
            className={`card-fav-float ${favorited ? "active" : ""}`}
            onClick={() => toggleWishlist(product)}
            title={favorited ? "Hapus dari favorit" : "Tambah ke favorit"}
            aria-label="Toggle Favorit"
          >
            {favorited ? "♥" : "♡"}
          </button>
        )}
      </div>

      <div className="card-body">
        <span className="card-brand">{product.brand || "NusaStore"}</span>
        <h3 className="card-title">{product.title || "Nama Produk Anda"}</h3>
        <p className="card-desc">
          {product.description ||
            "Deskripsi singkat produk akan tampil di sini."}
        </p>

        <div className="card-meta">
          <div className="price-group">
            {originalPrice && (
              <span className="price-old">{formatRupiah(originalPrice)}</span>
            )}
            <span className="price">{formatRupiah(price)}</span>
          </div>
          <span className="rating">
            ★ {Number(product.rating || 5).toFixed(1)}
          </span>
        </div>

        <div className="card-actions">
          {isPreview ? (
            <span className="btn btn-outline" style={{ cursor: "default" }}>
              Pratinjau Kartu
            </span>
          ) : (
            <Link to={`/produk/${product.id}`} className="btn btn-primary">
              Lihat Detail →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
