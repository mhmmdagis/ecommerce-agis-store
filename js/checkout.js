// Fungsi untuk menampilkan ringkasan pesanan
function agisDisplayOrderSummary() {
  const cart = agisGetFromStorage("agis-cart");
  const container = document.getElementById("agis-order-items");
  const subtotalElement = document.getElementById("agis-order-subtotal");
  const shippingElement = document.getElementById("agis-order-shipping");
  const totalElement = document.getElementById("agis-order-total");

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML =
      '<div class="agis-empty-state"><p>Keranjang belanja kosong</p></div>';

    if (subtotalElement) subtotalElement.textContent = "Rp 0";
    if (shippingElement) shippingElement.textContent = "Rp 0";
    if (totalElement) totalElement.textContent = "Rp 0";

    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
        <div class="agis-order-summary-item">
            <div>
                <h4>${item.name}</h4>
                <p>${item.quantity} x Rp ${item.price.toLocaleString(
        "id-ID"
      )}</p>
            </div>
            <span>Rp ${(item.price * item.quantity).toLocaleString(
              "id-ID"
            )}</span>
        </div>
    `
    )
    .join("");

  // Hitung total
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 0 ? 15000 : 0; // Biaya pengiriman flat Rp 15.000
  const total = subtotal + shipping;

  if (subtotalElement)
    subtotalElement.textContent = `Rp ${subtotal.toLocaleString("id-ID")}`;
  if (shippingElement)
    shippingElement.textContent = `Rp ${shipping.toLocaleString("id-ID")}`;
  if (totalElement)
    totalElement.textContent = `Rp ${total.toLocaleString("id-ID")}`;
}

// Fungsi untuk memproses checkout
function agisProcessCheckout(event) {
  event.preventDefault();

  const cart = agisGetFromStorage("agis-cart");

  if (cart.length === 0) {
    alert("Keranjang belanja Anda kosong!");
    return;
  }

  // Validasi form
  const form = document.getElementById("agis-checkout-form");
  const formData = new FormData(form);

  const requiredFields = [
    "name",
    "email",
    "phone",
    "address",
    "city",
    "postal-code",
    "payment-method",
  ];

  for (let field of requiredFields) {
    if (!formData.get(field)) {
      alert(`Harap lengkapi field ${field}`);
      return;
    }
  }

  // Simpan data pesanan
  const order = {
    id: Date.now(),
    customer: {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      city: formData.get("city"),
      postalCode: formData.get("postal-code"),
      notes: formData.get("notes"),
    },
    payment: {
      method: formData.get("payment-method"),
      cardNumber: formData.get("card-number"),
      expiryDate: formData.get("expiry-date"),
      cvv: formData.get("cvv"),
    },
    items: cart,
    subtotal: cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    ),
    shipping: 15000,
    total:
      cart.reduce((total, item) => total + item.price * item.quantity, 0) +
      15000,
    date: new Date().toISOString(),
  };

  // Simpan pesanan
  const orders = agisGetFromStorage("agis-orders") || [];
  orders.push(order);
  agisSaveToStorage("agis-orders", orders);

  // Kosongkan keranjang
  agisSaveToStorage("agis-cart", []);
  agisUpdateCartCount();

  // Tampilkan konfirmasi
  alert(
    "Pesanan Anda telah berhasil diproses! Terima kasih telah berbelanja di Agis Store."
  );

  // Redirect ke halaman utama
  window.location.href = "index.html";
}

// Fungsi untuk toggle form pembayaran berdasarkan metode yang dipilih
function agisTogglePaymentForm() {
  const paymentMethod = document.getElementById("agis-payment-method").value;
  const cardPaymentFields = document.getElementById("agis-card-payment-fields");

  if (paymentMethod === "credit-card" || paymentMethod === "debit-card") {
    cardPaymentFields.style.display = "block";
  } else {
    cardPaymentFields.style.display = "none";
  }
}

// Inisialisasi checkout saat halaman dimuat
document.addEventListener("DOMContentLoaded", function () {
  agisDisplayOrderSummary();

  // Event listener untuk form checkout
  const checkoutForm = document.getElementById("agis-checkout-form");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", agisProcessCheckout);
  }

  // Event listener untuk metode pembayaran
  const paymentMethod = document.getElementById("agis-payment-method");
  if (paymentMethod) {
    paymentMethod.addEventListener("change", agisTogglePaymentForm);
    agisTogglePaymentForm(); // Panggil sekali untuk set initial state
  }
});
