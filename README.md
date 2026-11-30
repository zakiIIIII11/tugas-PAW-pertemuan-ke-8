Penjelasan Singkat untuk Laporan Pengumpulan Tugas

Anda dapat menggunakan rangkuman berikut untuk bagian penjelasan pada dokumen pengumpulan tugas:
1. **Routing dan Navigasi**
   
Aplikasi menggunakan react-router-dom dengan BrowserRouter untuk client-side routing tanpa reload halaman penuh melalui Link dan NavLink. Seluruh halaman dibungkus dalam nested route menggunakan MainLayout (<Outlet />) dan memiliki 5 halaman utama (/ Beranda, /produk Katalog, /produk/:id sebagai dynamic route Detail Produk, /tambah Tambah Produk, dan /favorit Daftar Favorit) serta halaman fallback 404.

2. **State Management**
   
- **Local State**: Digunakan pada Navbar (isMenuOpen) untuk toggle menu responsif dan pada ProductDetailPage (activeImage) untuk memilih foto galeri produk.
- **Global State**: Dikelola menggunakan Context API (StoreContext.jsx) untuk menyimpan daftar wishlist, customProducts, serta notifikasi toast yang dibagikan lintas komponen dan persisten dengan localStorage.
- **Server State**: Dikelola melalui custom hook useProducts dan useProductDetail dengan status data, loading, dan error.
- **URL State**: Dikelola menggunakan useSearchParams di CatalogPage untuk menyimpan parameter pencarian (q), kategori (category), pengurutan (sort), dan halaman (page) pada URL.
- **Form State**: Dikelola menggunakan controlled components di AddProductPage lengkap dengan validasi input per field.
  
3. **Data Fetching dan API**
   
Pengambilan data dilakukan secara terpisah di src/services/productService.js menggunakan fetch ke https://dummyjson.com/products. UI menangani indikator loading (LoadingState), pesan kegagalan dengan tombol coba lagi (ErrorState), dan tampilan data kosong (EmptyState).

4. **Custom Hooks**
   
- useProducts & useProductDetail (src/hooks/useProducts.js): Mengabstraksi logika pengambilan data API dan penanganan error/loading.
- useDebounce (src/hooks/useDebounce.js): Menunda pembaruan query pencarian ke URL State agar performa rendering tetap optimal.
  
5. **Struktur Folder**
   
Kode dipisah berdasarkan tanggung jawabnya ke dalam folder components, pages, layouts, hooks, services, dan context.
