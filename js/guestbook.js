// Fungsi untuk menampilkan pesan buku tamu
function agisDisplayGuestbookMessages() {
  const messages = agisGetFromStorage("agis-guestbook") || [];
  const container = document.getElementById("agis-guestbook-messages");

  if (!container) return;

  if (messages.length === 0) {
    container.innerHTML = `
            <div class="agis-empty-state">
                <h3>Belum ada pesan</h3>
                <p>Jadilah yang pertama meninggalkan pesan!</p>
            </div>
        `;
    return;
  }

  // Urutkan pesan dari yang terbaru
  messages.sort((a, b) => new Date(b.date) - new Date(a.date));

  container.innerHTML = messages
    .map(
      (message) => `
        <div class="agis-guestbook-message">
            <div class="agis-message-header">
                <span class="agis-message-author">${message.name}</span>
                <span class="agis-message-date">${new Date(
                  message.date
                ).toLocaleDateString("id-ID")}</span>
            </div>
            <div class="agis-message-content">
                <p>${message.message}</p>
            </div>
        </div>
    `
    )
    .join("");
}

// Fungsi untuk menangani pengiriman form buku tamu
function agisHandleGuestbookSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const formData = new FormData(form);

  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  // Validasi form
  if (!name || !email || !message) {
    alert("Harap lengkapi semua field!");
    return;
  }

  // Validasi email sederhana
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Harap masukkan alamat email yang valid!");
    return;
  }

  // Simpan pesan
  const messages = agisGetFromStorage("agis-guestbook") || [];
  const newMessage = {
    id: Date.now(),
    name: name,
    email: email,
    message: message,
    date: new Date().toISOString(),
  };

  messages.push(newMessage);
  agisSaveToStorage("agis-guestbook", messages);

  // Reset form
  form.reset();

  // Tampilkan pesan sukses
  alert("Pesan Anda berhasil dikirim! Terima kasih atas feedbacknya.");

  // Perbarui tampilan pesan
  agisDisplayGuestbookMessages();
}

// Inisialisasi buku tamu saat halaman dimuat
document.addEventListener("DOMContentLoaded", function () {
  agisDisplayGuestbookMessages();

  const form = document.getElementById("agis-guestbook-form");
  if (form) {
    form.addEventListener("submit", agisHandleGuestbookSubmit);
  }
});
