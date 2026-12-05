/* Logika kode promo (dipakai website). Membutuhkan PROMO dari promo-data.js dan MENU dari menu-data.js */
const PromoKit = (() => {
  const rupiah = n => "Rp" + (n || 0).toLocaleString("id-ID");
  const hariIni = () => new Date().toLocaleDateString("sv-SE");
  const norm = s => String(s || "").trim().toUpperCase().replace(/\s+/g, "");
  const tglId = t => new Date(t + "T00:00").toLocaleDateString("id-ID", {day:"numeric", month:"long", year:"numeric"});
  const cari = kode => PROMO.find(p => norm(p.kode) === norm(kode)) || null;
  const namaKat = p => (p.kategori || []).map(k => (typeof MENU !== "undefined" && MENU[k]) ? MENU[k].judul : k).join(", ");
  function syarat(p){
    const s = [];
    s.push(p.jenis === "persen" ? `Diskon ${p.nilai}%` : `Potongan ${rupiah(p.nilai)}`);
    s.push(p.kategori && p.kategori.length ? "khusus " + namaKat(p) : "semua menu");
    if (p.min) s.push("min. belanja " + rupiah(p.min));
    if (p.jenis === "persen" && p.maks) s.push("maks. potongan " + rupiah(p.maks));
    if (p.sampai) s.push("sampai " + tglId(p.sampai));
    return s.join(" · ");
  }
  /* items: [{kat, h, q}] */
  function hitung(p, items){
    const sub = items.reduce((a, m) => a + m.h * m.q, 0), gagal = pesan => ({ok:false, pesan, diskon:0, sub, promo:p});
    if (!p) return gagal("Kode promo tidak ditemukan.");
    if (!p.aktif) return gagal("Kode promo ini sedang tidak aktif.");
    const t = hariIni();
    if (p.dari && t < p.dari) return gagal("Kode promo mulai berlaku " + tglId(p.dari) + ".");
    if (p.sampai && t > p.sampai) return gagal("Kode promo sudah berakhir.");
    if (!items.length) return gagal("Pilih menu dulu agar kode promo bisa dipakai.");
    const layak = items.filter(m => !p.kategori || !p.kategori.length || p.kategori.includes(m.kat)), sl = layak.reduce((a, m) => a + m.h * m.q, 0);
    if (!layak.length) return gagal("Kode ini hanya berlaku untuk menu " + namaKat(p) + ".");
    if (p.min && sl < p.min) return gagal(`Minimal belanja ${rupiah(p.min)}${p.kategori && p.kategori.length ? " untuk menu " + namaKat(p) : ""}. Saat ini ${rupiah(sl)}.`);
    let d = p.jenis === "persen" ? Math.floor(sl * p.nilai / 100) : Math.min(p.nilai, sl);
    if (p.jenis === "persen" && p.maks > 0) d = Math.min(d, p.maks);
    d = Math.max(0, Math.min(d, sub));
    return {ok:true, pesan:`Kode ${p.kode} dipakai. Hemat ${rupiah(d)}.`, diskon:d, sub, promo:p};
  }
  const publik = () => PROMO.filter(p => p.aktif && p.publik !== false);
  return {cari, hitung, syarat, publik, norm};
})();
