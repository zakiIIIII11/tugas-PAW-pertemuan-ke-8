import { useCallback, useEffect, useState } from "react";
import { fetchAllProducts, fetchProductById } from "../services/productService";
import { useStore } from "../context/StoreContext";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAllProducts(90);
      setProducts(data);
    } catch (err) {
      setError(err.message || "Terjadi kesalahan saat mengambil data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return { products, loading, error, refetch: loadProducts };
}

export function useProductDetail(id) {
  const { customProducts } = useStore();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDetail = useCallback(async () => {
    setLoading(true);
    setError(null);

    // Cek terlebih dahulu apakah produk merupakan data lokal hasil input form
    const localMatch = customProducts.find(
      (item) => String(item.id) === String(id),
    );
    if (localMatch) {
      setProduct(localMatch);
      setLoading(false);
      return;
    }

    try {
      const data = await fetchProductById(id);
      setProduct(data);
    } catch (err) {
      setError(err.message || "Gagal memuat detail produk.");
    } finally {
      setLoading(false);
    }
  }, [id, customProducts]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  return { product, loading, error, refetch: loadDetail };
}
