import { createContext, useContext, useEffect, useState } from "react";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("nusastore_theme") || "light";
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("nusastore_wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [customProducts, setCustomProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("nusastore_custom_products");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [toast, setToast] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("nusastore_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("nusastore_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(
      "nusastore_custom_products",
      JSON.stringify(customProducts),
    );
  }, [customProducts]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast("");
    }, 2800);
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some(
        (item) => String(item.id) === String(product.id),
      );
      if (exists) {
        showToast(`"${product.title}" dihapus dari favorit.`);
        return prev.filter((item) => String(item.id) !== String(product.id));
      } else {
        showToast(`"${product.title}" ditambahkan ke favorit.`);
        return [...prev, product];
      }
    });
  };

  const isInWishlist = (id) => {
    return wishlist.some((item) => String(item.id) === String(id));
  };

  const clearWishlist = () => {
    setWishlist([]);
    showToast("Daftar favorit berhasil dikosongkan.");
  };

  const addCustomProduct = (newProduct) => {
    const productWithMeta = {
      ...newProduct,
      id: `local-${Date.now()}`,
      isLocal: true,
      rating: 5.0,
      discountPercentage: 0,
      images: [newProduct.thumbnail],
    };
    setCustomProducts((prev) => [productWithMeta, ...prev]);
    showToast(`Produk "${newProduct.title}" berhasil disimpan!`);
    return productWithMeta;
  };

  const removeCustomProduct = (id) => {
    setCustomProducts((prev) => prev.filter((item) => item.id !== id));
    setWishlist((prev) => prev.filter((item) => item.id !== id));
    showToast("Produk lokal berhasil dihapus.");
  };

  return (
    <StoreContext.Provider
      value={{
        theme,
        toggleTheme,
        wishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        customProducts,
        addCustomProduct,
        removeCustomProduct,
        toast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore harus digunakan di dalam StoreProvider");
  }
  return context;
}
