/* Footer bersama untuk semua halaman */
(function () {
  const f = document.querySelector("footer"); if (!f) return;
  const K = typeof KONTAK !== "undefined" ? KONTAK : {};
  const digits = (K.whatsapp || "").replace(/\D/g, "").replace(/^62/, "");
  const hub = [
    K.whatsapp ? `<a href="${K.whatsapp}" target="_blank" rel="noopener">WhatsApp +62 ${digits.replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3")}</a>` : "",
    K.instagram ? `<a href="${K.instagram}" target="_blank" rel="noopener">Instagram</a>` : "",
    K.tiktok ? `<a href="${K.tiktok}" target="_blank" rel="noopener">TikTok</a>` : "",
    K.alamat ? `<span>${K.alamat}</span>` : "", K.jam ? `<span>${K.jam}</span>` : ""
  ].join("") || "<span>Informasi kontak segera diperbarui.</span>";
  f.className = "foot";
  f.innerHTML = `<div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand"><div class="logo-baris"><img src="img/logo.png" alt="Logo SIBRERIA"><div><b>SIBRERIA Café &amp; Bakery</b><span>Taste, Relax, Enjoy.</span></div></div>
        <p>Tempat menikmati kopi, bakery, dan waktu santai dalam suasana yang ramah dan hangat.</p></div>
      <nav aria-label="Tautan footer"><h4>Jelajahi</h4><a href="index.html#beranda">Beranda</a><a href="index.html#cerita">Cerita</a><a href="menu.html">Daftar menu</a><a href="index.html#galeri">Galeri</a><a href="reservasi.html">Reservasi</a></nav>
      <div class="hub"><h4>Hubungi</h4>${hub}</div>
    </div>
    <div class="kata-besar" aria-hidden="true">SIBRERIA</div>
    <div class="foot-bawah"><span>© 2026 SIBRERIA. All rights reserved.</span><span>Taste · Relax · Enjoy</span></div>
  </div>`;
})();
