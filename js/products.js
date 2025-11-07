// Data produk
function agisGetProducts() {
  return [
    {
      id: 1,
      name: "Lenovo Legion 5 2025",
      price: 29369194,
      description:
        "RTX5070 Ryzen AI 7 350 64GB 2TB SSD Win11+Office 2024 15,1 WQXGA OLED 165Hz",
      image: "assets/lenovo-2.webp",
      category: "laptop",
      featured: true,
      fullDescription: `Lenovo Legion 5 2025 hadir dengan spesifikasi terbaik di kelasnya:
- Processor: Ryzen AI 7 350 dengan teknologi AI terintegrasi
- RAM: 64GB DDR5 untuk multitasking tanpa hambatan
- Storage: 2TB SSD NVMe untuk kecepatan maksimal
- GPU: NVIDIA RTX5070 untuk performa gaming terbaik
- Display: 15.1" WQXGA OLED dengan refresh rate 165Hz
- OS: Windows 11 + Microsoft Office 2024
- Fitur tambahan: RGB Keyboard, Advanced Cooling System`,
    },
    {
      id: 2,
      name: "LED Monitor 24 inch  ",
      price: 677180,
      description: "Monitor PC Berkualitas Premium dengan HDMI 1080p",
      image: "assets/monitor-1.webp",
      category: "monitor",
      featured: true,
      fullDescription: `LED Monitor 24 inch dengan spesifikasi lengkap:
- Ukuran layar: 24 inch
- Resolusi: Full HD 1080p
- Port: HDMI, VGA
- Refresh Rate: 75Hz
- Panel Type: LED IPS
- Response Time: 5ms
- Viewing Angle: 178°/178°
- Built-in Speaker: Yes
- VESA Mount: Compatible`,
    },
    {
      id: 3,
      name: "nokia 130 23",
      price: 149923,
      description: "HP Jadul Murah HANDPHONE murah Mobile Phone 2 SIM",
      image: "assets/nokia-1.webp",
      category: "handphone",
      featured: false,
      fullDescription: `Nokia 130 23 dengan fitur lengkap:
- Dual SIM
- Baterai tahan lama hingga 7 hari
- Radio FM
- MP3 Player
- Kamera VGA
- Memory eksternal hingga 32GB
- Torch light
- Nokia Series 30+
- Durability: Tahan banting`,
    },
    {
      id: 4,
      name: "HP NOKIA 110 2019",
      price: 112400,
      description:
        "(BARU) [GARANSI 1 TAHUN] Kamera, MP3, Musik, Radio, Slot Memori, Dual SIM | Awet",
      image: "assets/nokia-2.webp",
      category: "handphone",
      featured: true,
      fullDescription: `HP NOKIA 110 2019 dengan fitur lengkap:
- Garansi resmi 1 tahun
- Dual SIM
- Kamera VGA
- MP3 Player & Radio FM
- Memory slot up to 32GB
- Battery: 800mAh
- Display: 1.77" QQVGA
- Games: Snake Xenzia & others
- Torch light
- Durability: Tahan banting`,
    },
    {
      id: 5,
      name: "Xiaomi Gaming Monitor G24i 2026",
      price: 1489000,
      description:
        "Fast IPS FHD Resolution | Faster Refresh Rate 200Hz | 1ms GTG Response Time",
      image: "assets/monitor-2.webp",
      category: "monitor",
      featured: false,
      fullDescription: `Xiaomi Gaming Monitor G24i 2026 dengan spesifikasi gaming:
- Panel: Fast IPS
- Resolusi: FHD (1920 x 1080)
- Refresh Rate: 200Hz
- Response Time: 1ms GTG
- Gaming Features: AMD FreeSync Premium
- HDR: HDR10
- Ports: HDMI 2.0 x2, DisplayPort 1.4
- Blue Light Reduction
- Flicker-Free Technology
- VESA Mount: 100x100mm`,
    },
    {
      id: 6,
      name: "Monitor 24 inch ",
      price: 629000,
      description:
        "Monitor PC 19/22 inch 75Hz 1080p IPS 178 Responsiveness 1ms PS3/PS4 HDMI/VGA/DP",
      image: "assets/monitor-3.webp",
      category: "monitor",
      featured: false,
      fullDescription: `Monitor 24 inch dengan spesifikasi:
- Panel: IPS
- Resolusi: 1080p Full HD
- Refresh Rate: 75Hz
- Response Time: 1ms
- Viewing Angle: 178°
- Ports: HDMI, VGA, DisplayPort
- Console Compatible: PS3/PS4
- Low Blue Light
- Anti-Glare Screen
- VESA Mount Ready`,
    },
    {
      id: 7,
      name: "Nokia 150 (2023)",
      price: 223000,
      description:
        "(2023) Murah HP Tahan Banting, Dual SIM, Radio FM, Baterai Awet, Handphone Cuci Gudang",
      image: "assets/nokia-3.webp",
      category: "handphone",
      featured: true,
      fullDescription: `Nokia 150 (2023) dengan fitur lengkap:
- Dual SIM
- Baterai Li-Ion 1020 mAh
- Standby time hingga 25 hari
- Radio FM dengan speaker
- MP3 player
- Kamera dengan flash
- Memory card support up to 32GB
- Games built-in
- Wireless FM radio
- Durability: Extra tahan banting`,
    },
    {
      id: 8,
      name: "Lenovo ThinkPad E14 Gen 7 2025 ",
      price: 18128000,
      description:
        "Core Ultra 5 225U 8GB 512SSD Windows 11 Pro 14 Inch FHD IPS 5XID",
      image: "assets/lenovo-1.webp",
      category: "laptop",
      featured: true,
      fullDescription: `Lenovo ThinkPad E14 Gen 7 2025 dengan spesifikasi:
- Processor: Intel Core Ultra 5 225U
- RAM: 8GB DDR5
- Storage: 512GB SSD NVMe
- Display: 14" FHD IPS Anti-glare
- OS: Windows 11 Pro
- Security: Fingerprint Reader, TPM 2.0
- Ports: USB-C, USB-A, HDMI
- Battery: Up to 12 hours
- Weight: 1.59 kg
- Military-grade durability`,
    },
  ];
}

// Fungsi untuk menampilkan produk
function agisDisplayProducts(productsToShow, containerId) {
  const container = document.getElementById(containerId);

  if (!container) return;

  if (productsToShow.length === 0) {
    container.innerHTML = `
            <div class="agis-empty-state">
                <h3>Tidak ada produk yang ditemukan</h3>
                <p>Coba gunakan kata kunci lain atau filter berbeda</p>
            </div>
        `;
    return;
  }

  container.innerHTML = productsToShow
    .map(
      (product) => `
        <div class="agis-product-card">
            <img src="${product.image}" alt="${
        product.name
      }" class="agis-product-image">
            <div class="agis-product-content">
                <h3 class="agis-product-title">${product.name}</h3>
                <p class="agis-product-price">Rp ${product.price.toLocaleString(
                  "id-ID"
                )}</p>
                <p class="agis-product-description">${product.description}</p>
                <div class="agis-product-actions">
                    <a href="product-detail.html?id=${
                      product.id
                    }" class="agis-btn agis-btn-secondary">Detail</a>
                    <button class="agis-btn agis-btn-primary agis-add-to-cart" data-id="${
                      product.id
                    }">Tambah ke Keranjang</button>
                </div>
            </div>
        </div>
    `
    )
    .join("");

  // Tambahkan event listeners untuk tombol tambah ke keranjang
  document.querySelectorAll(".agis-add-to-cart").forEach((button) => {
    button.addEventListener("click", function () {
      const productId = parseInt(this.getAttribute("data-id"));
      agisAddToCart(productId);
    });
  });
}

// Fungsi untuk menampilkan produk unggulan di halaman utama
function agisDisplayFeaturedProducts() {
  const products = agisGetProducts();
  const featuredProducts = products.filter((product) => product.featured);
  agisDisplayProducts(featuredProducts, "agis-featured-products");
}

// Inisialisasi produk saat halaman dimuat
document.addEventListener("DOMContentLoaded", function () {
  agisDisplayFeaturedProducts();
});
