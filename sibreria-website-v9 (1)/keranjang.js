/* Keranjang pesanan (disimpan di browser) dipakai bersama halaman menu dan reservasi */
const KR = (() => {
  const K = "sibreria-keranjang"; let d = {};
  try { d = JSON.parse(localStorage.getItem(K)) || {}; } catch (e) {}
  const qty = n => d[n] || 0;
  const daftar = () => Object.keys(d).filter(n => CARI[n]).map(n => ({...CARI[n], q: d[n]}));
  const jumlah = () => daftar().reduce((a, m) => a + m.q, 0);
  const total = () => daftar().reduce((a, m) => a + m.q * m.h, 0);
  function segar() {
    document.querySelectorAll(".step").forEach(s => { const q = qty(s.dataset.n); s.classList.toggle("ada", q > 0); s.querySelector("b").textContent = q; });
    document.querySelectorAll("[data-kr-jumlah]").forEach(e => e.textContent = jumlah());
    document.querySelectorAll("[data-kr-total]").forEach(e => e.textContent = rp(total()));
    document.dispatchEvent(new Event("kr"));
  }
  function simpan() { try { localStorage.setItem(K, JSON.stringify(d)); } catch (e) {} segar(); }
  function ubah(n, x) { const v = Math.max(0, Math.min(50, qty(n) + x)); if (v) d[n] = v; else delete d[n]; simpan(); }
  const kosongkan = () => { d = {}; simpan(); };
  const step = n => `<span class="step${qty(n) ? " ada" : ""}" data-n="${esc(n)}"><button type="button" data-d="-1" aria-label="Kurangi ${esc(n)}">−</button><b>${qty(n)}</b><button type="button" data-d="1" aria-label="Tambah ${esc(n)}">+</button></span>`;
  document.addEventListener("click", e => {
    const b = e.target.closest(".step button"); if (!b) return;
    const s = b.closest(".step"); ubah(s.dataset.n, +b.dataset.d);
    s.classList.remove("pop"); void s.offsetWidth; s.classList.add("pop");
  });
  return {qty, daftar, jumlah, total, ubah, kosongkan, step, segar};
})();
