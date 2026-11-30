import { Route, Routes } from "react-router-dom";
import { StoreProvider } from "./context/StoreContext";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import AddProductPage from "./pages/AddProductPage";
import WishlistPage from "./pages/WishlistPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <StoreProvider>
      <Routes>
        {/* Nested Route di dalam MainLayout */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="produk" element={<CatalogPage />} />
          {/* Dynamic Route */}
          <Route path="produk/:id" element={<ProductDetailPage />} />
          <Route path="tambah" element={<AddProductPage />} />
          <Route path="favorit" element={<WishlistPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </StoreProvider>
  );
}
