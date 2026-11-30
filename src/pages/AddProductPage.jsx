import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

const INITIAL_FORM = {
  title: "",
  price: "",
  category: "",
  brand: "",
  stock: "10",
  thumbnail: "",
  description: "",
};

const CATEGORIES = [
  "Kecantikan",
  "Parfum",
  "Furnitur",
  "Sembako & Makanan",
  "Dekorasi Rumah",
  "Perlengkapan Dapur",
  "Laptop & Elektronik",
  "Fashion Pria",
];

export default function AddProductPage() {
  const { addCustomProduct, customProducts } = useStore();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const validate = (values) => {
    const newErrors = {};

    if (!values.title.trim()) {
      newErrors.title = "Nama produk wajib diisi.";
    } else if (values.title.trim().length < 3) {
      newErrors.title = "Nama produk minimal 3 karakter.";
    }

    if (!values.price) {
      newErrors.price = "Harga wajib diisi.";
    } else if (
      Number(values.price) <= 0 ||
      Number.isNaN(Number(values.price))
    ) {
      newErrors.price = "Harga harus berupa angka lebih dari 0.";
    }

    if (!values.category) {
      newErrors.category = "Silakan pilih kategori produk.";
    }

    if (values.stock === "" || Number(values.stock) < 0) {
      newErrors.stock = "Stok tidak boleh bernilai negatif.";
    }

    if (values.thumbnail.trim()) {
      try {
        new URL(values.thumbnail.trim());
      } catch {
        newErrors.thumbnail = "URL gambar tidak valid (contoh: https://...).";
      }
    }

    if (!values.description.trim()) {
      newErrors.description = "Deskripsi produk wajib diisi.";
    } else if (values.description.trim().length < 10) {
      newErrors.description = "Deskripsi minimal 10 karakter.";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    addCustomProduct({
      title: formData.title.trim(),
      price: Number(formData.price),
      category: formData.category,
      brand: formData.brand.trim() || "Produk Lokal",
      stock: Number(formData.stock),
      thumbnail:
        formData.thumbnail.trim() ||
        "https://dummyjson.com/image/400x300/2563eb/ffffff?text=Produk+Baru",
      description: formData.description.trim(),
    });

    setFormData(INITIAL_FORM);
    setErrors({});
  };

  const previewProduct = {
    id: "preview",
    isLocal: true,
    title: formData.title || "Nama Produk Anda",
    price: Number(formData.price) || 0,
    category: formData.category || "kategori",
    brand: formData.brand || "Produk Lokal",
    thumbnail:
      formData.thumbnail ||
      "https://dummyjson.com/image/400x300/2563eb/ffffff?text=Live+Preview",
    description:
      formData.description ||
      "Deskripsi produk yang Anda tulis akan muncul di kartu ini.",
    rating: 5.0,
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h1>Tambah Produk Lokal</h1>
          <p style={{ color: "var(--muted)" }}>
            Isi formulir di bawah untuk menambahkan produk ke Global State
            dengan pratinjau langsung.
          </p>
        </div>
        <Link to="/produk" className="btn btn-outline">
          Lihat di Katalog →
        </Link>
      </div>

      <div className="form-layout">
        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Nama Produk *
            </label>
            <input
              id="title"
              name="title"
              type="text"
              className={`input ${errors.title ? "input-error" : ""}`}
              placeholder="Contoh: Keyboard Mechanical Wireless"
              value={formData.title}
              onChange={handleChange}
            />
            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <div className="form-group">
              <label htmlFor="price" className="form-label">
                Harga (USD) *
              </label>
              <input
                id="price"
                name="price"
                type="number"
                step="0.01"
                className={`input ${errors.price ? "input-error" : ""}`}
                placeholder="Contoh: 49.99"
                value={formData.price}
                onChange={handleChange}
              />
              {errors.price && (
                <span className="form-error">{errors.price}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="stock" className="form-label">
                Stok
              </label>
              <input
                id="stock"
                name="stock"
                type="number"
                className={`input ${errors.stock ? "input-error" : ""}`}
                value={formData.stock}
                onChange={handleChange}
              />
              {errors.stock && (
                <span className="form-error">{errors.stock}</span>
              )}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <div className="form-group">
              <label htmlFor="category" className="form-label">
                Kategori *
              </label>
              <select
                id="category"
                name="category"
                className={`select ${errors.category ? "input-error" : ""}`}
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">-- Pilih Kategori --</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.replace(/-/g, " ")}
                  </option>
                ))}
              </select>
              {errors.category && (
                <span className="form-error">{errors.category}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="brand" className="form-label">
                Merek (Opsional)
              </label>
              <input
                id="brand"
                name="brand"
                type="text"
                className="input"
                placeholder="Contoh: Logitech"
                value={formData.brand}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="thumbnail" className="form-label">
              URL Gambar (Opsional)
            </label>
            <input
              id="thumbnail"
              name="thumbnail"
              type="url"
              className={`input ${errors.thumbnail ? "input-error" : ""}`}
              placeholder="https://example.com/gambar.jpg"
              value={formData.thumbnail}
              onChange={handleChange}
            />
            {errors.thumbnail && (
              <span className="form-error">{errors.thumbnail}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Deskripsi Produk *
            </label>
            <textarea
              id="description"
              name="description"
              rows="4"
              className={`textarea ${errors.description ? "input-error" : ""}`}
              placeholder="Tuliskan deskripsi lengkap minimal 10 karakter..."
              value={formData.description}
              onChange={handleChange}
            />
            {errors.description && (
              <span className="form-error">{errors.description}</span>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%" }}
          >
            Simpan Produk ke Katalog
          </button>
        </form>

        <aside className="preview-sticky">
          <p
            style={{
              fontWeight: 700,
              fontSize: "0.88rem",
              color: "var(--muted)",
              marginBottom: "10px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Live Preview Kartu Produk
          </p>
          <ProductCard product={previewProduct} isPreview />
        </aside>
      </div>

      {customProducts.length > 0 && (
        <section style={{ marginTop: "44px" }}>
          <h2 style={{ marginBottom: "16px" }}>
            Daftar Produk Lokal Anda ({customProducts.length})
          </h2>
          <div className="product-grid">
            {customProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
