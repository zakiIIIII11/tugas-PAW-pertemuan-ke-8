const BASE_URL = "https://dummyjson.com";

/**
 * Format angka menjadi mata uang Rupiah (contoh: Rp 79.000)
 */
export function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

const CATEGORY_MAP = {
  beauty: "Kecantikan",
  fragrances: "Parfum",
  furniture: "Furnitur",
  groceries: "Sembako & Makanan",
  "home-decoration": "Dekorasi Rumah",
  "kitchen-accessories": "Perlengkapan Dapur",
  laptops: "Laptop & Elektronik",
  "mens-shirts": "Fashion Pria",
  "mens-shoes": "Sepatu Pria",
  "mens-watches": "Jam Tangan",
  "mobile-accessories": "Aksesoris HP",
  smartphones: "Smartphone",
};

// Pemetaan berdasarkan ID asli DummyJSON agar 100% sinkron dengan foto produknya
const PRODUCT_SYNC_MAP = {
  1: {
    title: "Maskara Essence Lash Princess",
    brand: "Essence",
    price: 85000,
    description:
      "Maskara Essence Lash Princess original untuk membuat bulu mata tampak lebih tebal, lentik, dan tahan lama seharian.",
  },
  2: {
    title: "Palet Eyeshadow dengan Cermin",
    brand: "Glamour Beauty",
    price: 165000,
    description:
      "Palet eyeshadow lengkap dengan berbagai pilihan warna natural hingga glam serta cermin praktis di dalamnya.",
  },
  3: {
    title: "Bedak Tabur Velvet Matte (Powder Canister)",
    brand: "Velvet Touch",
    price: 115000,
    description:
      "Bedak tabur halus dalam kemasan canister untuk hasil riasan matte yang ringan dan merata.",
  },
  4: {
    title: "Lipstik Merah Klasik Satin Matte",
    brand: "Chic Cosmetics",
    price: 95000,
    description:
      "Lipstik warna merah intens dengan tekstur lembut dan warna pigmented dalam sekali oles.",
  },
  5: {
    title: "Kuteks Merah Glossy (Red Nail Polish)",
    brand: "Nail Couture",
    price: 49000,
    description:
      "Cat kuku warna merah mengilap yang cepat kering dan tahan lama untuk tampilan kuku elegan.",
  },
  6: {
    title: "Parfum Calvin Klein CK One EDT 100ml",
    brand: "Calvin Klein",
    price: 680000,
    description:
      "Parfum unisex klasik dengan aroma segar citrus dan green tea yang cocok dipakai sehari-hari.",
  },
  7: {
    title: "Parfum Chanel Coco Noir Eau De Parfum",
    brand: "Chanel",
    price: 1850000,
    description:
      "Parfum mewah dengan perpaduan aroma grapefruit, bunga mawar, dan kayu cendana yang elegan.",
  },
  8: {
    title: "Parfum Dior J’adore Eau De Parfum",
    brand: "Dior",
    price: 1590000,
    description:
      "Wewangian floral ikonik dengan aroma melati, ylang-ylang, dan mawar Damaskus yang feminin.",
  },
  9: {
    title: "Parfum Dolce & Gabbana Dolce Shine EDP",
    brand: "Dolce & Gabbana",
    price: 1150000,
    description:
      "Parfum beraroma buah mangga segar dan bunga melati putih yang cerah dan menyegarkan.",
  },
  10: {
    title: "Parfum Gucci Bloom Eau De Parfum",
    brand: "Gucci",
    price: 1390000,
    description:
      "Parfum floral kaya aroma tuberose dan melati alami dalam botol porselen pink yang ikonik.",
  },
  11: {
    title: "Ranjang Tidur Minimalis Annibale Colombo",
    brand: "Annibale Colombo",
    price: 14500000,
    description:
      "Rangka tempat tidur kayu berkualitas tinggi dengan desain klasik modern untuk kenyamanan kamar tidur.",
  },
  12: {
    title: "Sofa Ruang Tamu Annibale Colombo",
    brand: "Annibale Colombo",
    price: 18900000,
    description:
      "Sofa ruang tamu empuk berbahan kain premium dengan sandaran ergonomis dan rangka kokoh.",
  },
  13: {
    title: "Meja Nakas Kayu Cherry Minimalis",
    brand: "WoodCraft",
    price: 2450000,
    description:
      "Meja samping tempat tidur berbahan kayu solid warna cherry lengkap dengan laci penyimpanan.",
  },
  14: {
    title: "Kursi Kerja Eksekutif Knoll Saarinen",
    brand: "Knoll",
    price: 4250000,
    description:
      "Kursi kantor dan ruang rapat dengan desain modern, bantalan empuk, serta kaki putar yang stabil.",
  },
  15: {
    title: "Kabinet Wastafel Kayu & Cermin Kamar Mandi",
    brand: "Bath Trends",
    price: 6800000,
    description:
      "Set wastafel kamar mandi berbahan kayu tahan lembap lengkap dengan cermin dan rak penyimpanan.",
  },
  16: {
    title: "Buah Apel Merah Segar (1 Kg)",
    brand: "Buah Nusantara",
    price: 38000,
    description:
      "Apel merah segar pilihan dengan rasa manis renyah, kaya serat dan vitamin untuk keluarga.",
  },
  17: {
    title: "Daging Sapi Potong Segar / Beef Steak (500g)",
    brand: "Daging Segar",
    price: 98000,
    description:
      "Potongan daging sapi segar berkualitas tinggi, empuk dan siap diolah menjadi steak atau semur.",
  },
  18: {
    title: "Makanan Kucing Kering Nutrisi Lengkap (1 Kg)",
    brand: "PetCare",
    price: 75000,
    description:
      "Pakan kering khusus kucing dengan nutrisi seimbang untuk menjaga kesehatan bulu dan pencernaan.",
  },
  19: {
    title: "Daging Ayam Potong Segar (1 Kg)",
    brand: "Fresh Poultry",
    price: 46000,
    description:
      "Daging ayam segar higienis yang siap dimasak untuk berbagai menu masakan rumah tangga.",
  },
  20: {
    title: "Minyak Goreng Kemasan Botol (2 Liter)",
    brand: "Dapur Kita",
    price: 39000,
    description:
      "Minyak goreng jernih serbaguna dalam kemasan botol praktis untuk menggoreng dan menumis.",
  },
  21: {
    title: "Timun Segar Pilihan (500g)",
    brand: "Sayur Segar",
    price: 12000,
    description:
      "Mentimun segar renyah yang cocok untuk lalapan, acar, salad, maupun minuman segar.",
  },
  22: {
    title: "Makanan Anjing Kering Bernutrisi (1.5 Kg)",
    brand: "PetCare",
    price: 92000,
    description:
      "Pakan anjing dengan kandungan protein dan mineral lengkap untuk menjaga energi dan daya tahan tubuh.",
  },
  23: {
    title: "Telur Ayam Negeri Segar (1 Kg)",
    brand: "Ternak Segar",
    price: 31000,
    description:
      "Telur ayam segar pilihan yang dipanen harian, cocok untuk lauk maupun bahan membuat kue.",
  },
  24: {
    title: "Ikan Fillet Segar / Fish Steak (500g)",
    brand: "Hasil Laut",
    price: 85000,
    description:
      "Potongan daging ikan segar kaya Omega-3, bersih dan praktis untuk dipanggang atau digoreng.",
  },
  25: {
    title: "Paprika Hijau Segar (250g)",
    brand: "Sayur Segar",
    price: 19000,
    description:
      "Paprika hijau segar renyah untuk campuran tumisan, capcay, pizza, maupun salad sehat.",
  },
  26: {
    title: "Cabai Hijau Besar Segar (250g)",
    brand: "Tani Lokal",
    price: 16000,
    description:
      "Cabai hijau segar langsung dari kebun untuk membuat sambal ijo dan masakan khas Nusantara.",
  },
  27: {
    title: "Madu Murni Kemasan Botol Kaca (500g)",
    brand: "Madu Alami",
    price: 78000,
    description:
      "Madu alami murni dalam jar kaca higienis untuk campuran minuman atau olesan makanan.",
  },
  28: {
    title: "Es Krim Manis Creamy Kemasan Cup",
    brand: "Gelato Fresh",
    price: 28000,
    description:
      "Es krim lembut dan menyegarkan, cocok dinikmati sebagai hidangan penutup di cuaca panas.",
  },
  29: {
    title: "Jus Buah Segar Kemasan Botol",
    brand: "Fresh Juice",
    price: 25000,
    description:
      "Minuman jus buah segar kaya vitamin tanpa pemanis buatan, nikmat disajikan dingin.",
  },
  30: {
    title: "Buah Kiwi Segar Pilihan (500g)",
    brand: "Buah Segar",
    price: 45000,
    description:
      "Buah kiwi hijau segar kaya Vitamin C dengan perpaduan rasa manis dan asam yang menyegarkan.",
  },
  31: {
    title: "Jeruk Lemon Segar Impor (500g)",
    brand: "Buah Segar",
    price: 24000,
    description:
      "Lemon kuning segar kaya vitamin C untuk infused water, teh hangat, dan bumbu masakan.",
  },
  32: {
    title: "Susu Segar Kemasan Botol (1 Liter)",
    brand: "Dairy Fresh",
    price: 26000,
    description:
      "Susu sapi segar bernutrisi tinggi sumber kalsium dan protein untuk dikonsumsi setiap hari.",
  },
  33: {
    title: "Buah Mulberry / Murbei Segar (250g)",
    brand: "Kebun Berry",
    price: 42000,
    description:
      "Buah mulberry segar kaya antioksidan, cocok dimakan langsung atau dijadikan topping yogurt.",
  },
  34: {
    title: "Kopi Instan Nescafe Jar",
    brand: "Nescafe",
    price: 69000,
    description:
      "Kopi instan Nescafe pilihan dengan aroma kopi panggang yang khas dan nikmat diseduh panas atau dingin.",
  },
  35: {
    title: "Kentang Segar Pilihan (1 Kg)",
    brand: "Tani Lokal",
    price: 22000,
    description:
      "Kentang segar berkualitas dengan tekstur pulen untuk perkedel, kentang goreng, atau sup.",
  },
  36: {
    title: "Susu Bubuk Protein Gym (Protein Powder)",
    brand: "NutriFit",
    price: 295000,
    description:
      "Suplemen protein bubuk untuk membantu pemulihan dan pembentukan otot setelah berolahraga.",
  },
  37: {
    title: "Bawang Merah Segar (500g)",
    brand: "Tani Lokal",
    price: 24000,
    description:
      "Bawang merah segar beraroma kuat sebagai bumbu dasar utama berbagai masakan Indonesia.",
  },
  38: {
    title: "Beras Putih Pulen Berkualitas (5 Kg)",
    brand: "Padi Nusantara",
    price: 74000,
    description:
      "Beras putih bersih dan pulen untuk kebutuhan nasi keluarga sehari-hari.",
  },
  39: {
    title: "Minuman Soda Kaleng Dingin",
    brand: "Sparkling Drink",
    price: 12000,
    description:
      "Minuman berkarbonasi menyegarkan dalam kemasan kaleng praktis, nikmat diminum saat dingin.",
  },
  40: {
    title: "Buah Stroberi Segar (250g)",
    brand: "Kebun Berry",
    price: 35000,
    description:
      "Stroberi merah segar beraroma manis untuk camilan sehat, jus, maupun hiasan kue.",
  },
  41: {
    title: "Tisu Wajah Kemasan Kotak (Tissue Box)",
    brand: "SoftCare",
    price: 18000,
    description:
      "Tisu wajah lembut 2 lapis dalam kemasan box rapi untuk meja kerja, mobil, atau ruang tamu.",
  },
  42: {
    title: "Air Mineral Kemasan Botol",
    brand: "Pure Water",
    price: 6000,
    description:
      "Air minum mineral murni dan segar dalam kemasan botol praktis siap bawa.",
  },
};

// Terjemahan judul untuk produk kategori lain (dekorasi, dapur, laptop, fashion)
const TITLE_TRANSLATION_MAP = {
  "Decoration Swing": "Hiasan Meja Ayunan Dekoratif",
  "Family Tree Photo Frame": "Bingkai Foto Pohon Keluarga",
  "House Showpiece Plant": "Tanaman Hias Daun Dalam Pot",
  "Plant Pot": "Pot Tanaman Minimalis",
  "Table Lamp": "Lampu Meja Tidur Minimalis",
  "Bamboo Spatula": "Spatula Kayu Bambu Dapur",
  "Black Aluminium Cup": "Gelas Aluminium Hitam Elegan",
  "Black Whisk": "Pengocok Adonan Whisk Hitam",
  "Boxed Blender": "Blender Dapur Serbaguna",
  "Carbon Steel Wok": "Wajan Penggorengan Carbon Steel",
  "Chopping Board": "Talenan Kayu Potong Dapur",
  "Citrus Squeezer Yellow": "Alat Peras Jeruk Manual Kuning",
  "Egg Slicer": "Alat Pemotong Telur Praktis",
  "Electric Stove": "Kompor Listrik Portable Minimalis",
  "Fine Mesh Strainer": "Saringan Halus Stainless Dapur",
  Fork: "Garpu Makan Stainless Steel",
  Glass: "Gelas Kaca Bening Minimalis",
  "Grater Black": "Parutan Keju & Sayur Hitam",
  "Hand Blender": "Hand Blender Pengaduk Makanan",
  "Ice Cube Tray": "Cetakan Es Batu Silikon",
  "Kitchen Sieve": "Ayakan Tepung Stainless Dapur",
  Knife: "Pisau Dapur Tajam Stainless",
  "Lunch Box": "Kotak Bekal Makan Praktis",
  "Microwave Oven": "Oven Microwave Digital Dapur",
  "Apple MacBook Pro 14 Inch Space Grey":
    "Laptop Apple MacBook Pro 14 Inci Space Grey",
  "Asus Zenbook Pro Dual Screen Laptop": "Laptop Asus Zenbook Pro Dual Screen",
  "Huawei Matebook X Pro": "Laptop Huawei MateBook X Pro",
  "Lenovo Yoga 920": "Laptop Lenovo Yoga 920 Touchscreen",
  "New DELL XPS 13 9300 Laptop": "Laptop Dell XPS 13 9300 Ultrabook",
  "Blue & Black Check Shirt": "Kemeja Kotak-Kotak Biru Hitam Pria",
  "Gigabyte Aorus Men Tshirt": "Kaos Pria Gigabyte Aorus Hitam",
  "Man Plaid Shirt": "Kemeja Flanel Kotak Pria",
  "Man Short Sleeve Shirt": "Kemeja Lengan Pendek Pria Kasual",
  "Men Check Shirt": "Kemeja Kotak Kasual Pria",
};

function localizeProduct(item) {
  const mappedCategory =
    CATEGORY_MAP[item.category] ||
    (item.category ? item.category.replace(/-/g, " ") : "Lainnya");

  const synced = PRODUCT_SYNC_MAP[item.id];
  const translatedTitle = TITLE_TRANSLATION_MAP[item.title] || item.title;
  const convertedRupiah =
    Math.round((Number(item.price) * 15500) / 1000) * 1000;

  return {
    ...item,
    title: synced?.title || translatedTitle,
    brand: synced?.brand || item.brand || "Official Store",
    price: synced?.price || Math.max(15000, convertedRupiah),
    category: mappedCategory,
    description:
      synced?.description ||
      `${translatedTitle} — produk pilihan pada kategori ${mappedCategory} dengan kualitas terjamin.`,
  };
}

/**
 * Mengambil daftar produk dari Public API DummyJSON lalu menyinkronkannya ke Bahasa Indonesia & Rupiah
 */
export async function fetchAllProducts(limit = 90) {
  const response = await fetch(`${BASE_URL}/products?limit=${limit}`);
  if (!response.ok) {
    throw new Error(`Gagal memuat data produk (Status: ${response.status})`);
  }
  const data = await response.json();
  const rawProducts = data.products || [];
  return rawProducts.map(localizeProduct);
}

/**
 * Mengambil detail satu produk berdasarkan ID
 */
export async function fetchProductById(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Produk tidak ditemukan.");
    }
    throw new Error(`Gagal memuat detail produk (Status: ${response.status})`);
  }
  const data = await response.json();
  return localizeProduct(data);
}
