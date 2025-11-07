// Fungsi untuk mendapatkan data dari localStorage
function agisGetFromStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (error) {
    console.error(`Error getting ${key} from storage:`, error);
    return [];
  }
}

// Fungsi untuk menyimpan data ke localStorage
function agisSaveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving ${key} to storage:`, error);
  }
}

// Fungsi untuk memperbarui jumlah item di keranjang
function agisUpdateCartCount() {
  const cart = agisGetFromStorage("agis-cart");
  const cartCount = document.getElementById("agis-cart-count");

  if (cartCount) {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
  }
}

// Fungsi untuk menambahkan produk ke keranjang
function agisAddToCart(productId) {
  const products = agisGetProducts();
  const cart = agisGetFromStorage("agis-cart");
  const product = products.find((p) => p.id === productId);

  if (!product) {
    alert("Produk tidak ditemukan!");
    return;
  }

  // Cek apakah produk sudah ada di keranjang
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }

  agisSaveToStorage("agis-cart", cart);
  agisUpdateCartCount();
  alert("Produk berhasil ditambahkan ke keranjang!");
}

// Fungsi untuk toggle menu mobile
function agisSetupMobileMenu() {
  const mobileToggle = document.getElementById("agis-mobile-toggle");
  const nav = document.querySelector(".agis-nav");

  if (mobileToggle && nav) {
    mobileToggle.addEventListener("click", function () {
      nav.classList.toggle("active");

      // Animasi hamburger icon
      const spans = this.querySelectorAll("span");
      if (nav.classList.contains("active")) {
        spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
        spans[1].style.opacity = "0";
        spans[2].style.transform = "rotate(-45deg) translate(7px, -6px)";
      } else {
        spans[0].style.transform = "none";
        spans[1].style.opacity = "1";
        spans[2].style.transform = "none";
      }
    });
  }
}

// Inisialisasi saat halaman dimuat
document.addEventListener("DOMContentLoaded", function () {
  agisUpdateCartCount();
  agisSetupMobileMenu();
});
