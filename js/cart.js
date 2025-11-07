// Fungsi untuk menampilkan item di keranjang
function agisDisplayCartItems() {
  const cart = agisGetFromStorage("agis-cart");
  const container = document.getElementById("agis-cart-items");
  const totalElement = document.getElementById("agis-cart-total");
  const checkoutBtn = document.getElementById("agis-checkout-btn");

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
            <div class="agis-empty-state">
                <h3>Keranjang belanja Anda kosong</h3>
                <p>Silakan tambahkan beberapa produk terlebih dahulu</p>
                <a href="products.html" class="agis-btn agis-btn-primary">Belanja Sekarang</a>
            </div>
        `;

    if (totalElement) {
      totalElement.textContent = "Rp 0";
    }

    if (checkoutBtn) {
      checkoutBtn.style.display = "none";
    }

    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
        <div class="agis-cart-item">
            <img src="${item.image}" alt="${
        item.name
      }" class="agis-cart-item-image">
            <div class="agis-cart-item-details">
                <h3 class="agis-cart-item-title">${item.name}</h3>
                <p class="agis-cart-item-price">Rp ${item.price.toLocaleString(
                  "id-ID"
                )}</p>
                <div class="agis-cart-quantity">
                    <button class="agis-quantity-btn agis-decrease-quantity" data-id="${
                      item.id
                    }">-</button>
                    <input type="number" class="agis-quantity-input" value="${
                      item.quantity
                    }" min="1" data-id="${item.id}">
                    <button class="agis-quantity-btn agis-increase-quantity" data-id="${
                      item.id
                    }">+</button>
                </div>
            </div>
            <button class="agis-btn agis-btn-secondary agis-remove-from-cart" data-id="${
              item.id
            }">Hapus</button>
        </div>
    `
    )
    .join("");

  // Hitung total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (totalElement) {
    totalElement.textContent = `Rp ${total.toLocaleString("id-ID")}`;
  }

  // Tambahkan event listeners
  document.querySelectorAll(".agis-decrease-quantity").forEach((btn) => {
    btn.addEventListener("click", function () {
      const productId = parseInt(this.getAttribute("data-id"));
      agisUpdateCartQuantity(productId, -1);
    });
  });

  document.querySelectorAll(".agis-increase-quantity").forEach((btn) => {
    btn.addEventListener("click", function () {
      const productId = parseInt(this.getAttribute("data-id"));
      agisUpdateCartQuantity(productId, 1);
    });
  });

  document.querySelectorAll(".agis-quantity-input").forEach((input) => {
    input.addEventListener("change", function () {
      const productId = parseInt(this.getAttribute("data-id"));
      const newQuantity = parseInt(this.value);

      if (newQuantity < 1) {
        this.value = 1;
        return;
      }

      agisUpdateCartQuantity(productId, 0, newQuantity);
    });
  });

  document.querySelectorAll(".agis-remove-from-cart").forEach((btn) => {
    btn.addEventListener("click", function () {
      const productId = parseInt(this.getAttribute("data-id"));
      agisRemoveFromCart(productId);
    });
  });

  // Tampilkan tombol checkout
  if (checkoutBtn) {
    checkoutBtn.style.display = "inline-block";
  }
}

// Fungsi untuk memperbarui kuantitas item di keranjang
function agisUpdateCartQuantity(productId, change, newQuantity = null) {
  const cart = agisGetFromStorage("agis-cart");
  const item = cart.find((item) => item.id === productId);

  if (!item) return;

  if (newQuantity !== null) {
    item.quantity = newQuantity;
  } else {
    item.quantity += change;

    if (item.quantity < 1) {
      item.quantity = 1;
    }
  }

  agisSaveToStorage("agis-cart", cart);
  agisDisplayCartItems();
  agisUpdateCartCount();
}

// Fungsi untuk menghapus item dari keranjang
function agisRemoveFromCart(productId) {
  if (
    !confirm("Apakah Anda yakin ingin menghapus produk ini dari keranjang?")
  ) {
    return;
  }

  const cart = agisGetFromStorage("agis-cart");
  const updatedCart = cart.filter((item) => item.id !== productId);

  agisSaveToStorage("agis-cart", updatedCart);
  agisDisplayCartItems();
  agisUpdateCartCount();
}

// Fungsi untuk mengosongkan keranjang
function agisClearCart() {
  if (!confirm("Apakah Anda yakin ingin mengosongkan keranjang?")) {
    return;
  }

  agisSaveToStorage("agis-cart", []);
  agisDisplayCartItems();
  agisUpdateCartCount();
}

// Inisialisasi keranjang saat halaman dimuat
document.addEventListener("DOMContentLoaded", function () {
  agisDisplayCartItems();

  // Event listener untuk tombol clear cart
  const clearCartBtn = document.getElementById("agis-clear-cart");
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", agisClearCart);
  }
});
