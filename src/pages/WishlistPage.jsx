import { useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import { EmptyState } from "../components/StatusFeedback";

export default function WishlistPage() {
  const { wishlist, clearWishlist } = useStore();
  const navigate = useNavigate();

  return (
    <div>
      <div className="section-header">
        <div>
          <h1>Daftar Favorit Saya</h1>
          <p style={{ color: "var(--muted)" }}>
            Total produk tersimpan: {wishlist.length}
          </p>
        </div>
        {wishlist.length > 0 && (
          <button
            type="button"
            className="btn btn-danger"
            onClick={clearWishlist}
          >
            Kosongkan Favorit
          </button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <EmptyState
          title="Daftar Favorit Masih Kosong"
          description="Simpan produk yang Anda sukai dari halaman Katalog atau Detail Produk."
          actionLabel="Jelajahi Katalog Produk"
          onAction={() => navigate("/produk")}
        />
      ) : (
        <div className="product-grid">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
