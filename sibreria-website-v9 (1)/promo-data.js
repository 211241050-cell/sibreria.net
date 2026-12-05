/* ===== DATA KODE PROMO SIBRERIA =====
   File ini dibuat oleh program Pendataan (tab Promo > "Unduh promo-data.js").
   Untuk memperbarui promo di website: ganti file ini di repository GitHub, lalu commit.
   jenis: "persen" atau "nominal" | nilai: angka diskon | maks: batas potongan untuk persen (0 = tanpa batas)
   min: minimal belanja (0 = tanpa minimal) | kategori: [] = semua, atau daftar seperti ["kopi","roti"]
   dari/sampai: tanggal berlaku (YYYY-MM-DD, kosong = tanpa batas) | aktif: true/false | publik: tampil di daftar promo website */
const PROMO = [
  {kode:"KOPI20", ket:"Diskon 20% untuk semua kopi", jenis:"persen", nilai:20, maks:25000, min:0, kategori:["kopi"], dari:"2026-11-30", sampai:"2026-12-31", aktif:true, publik:true, kuota:0},
  {kode:"MANIS15K", ket:"Potongan Rp15.000 untuk roti, cake, dan dessert", jenis:"nominal", nilai:15000, maks:0, min:75000, kategori:["roti","cake","dessert"], dari:"2026-11-30", sampai:"2026-12-31", aktif:true, publik:true, kuota:0},
  {kode:"SIBRERIA15", ket:"Diskon 15% untuk semua menu", jenis:"persen", nilai:15, maks:50000, min:100000, kategori:[], dari:"2026-11-30", sampai:"2026-12-31", aktif:true, publik:true, kuota:0}
];
