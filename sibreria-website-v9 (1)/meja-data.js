/* 30 meja: 70% Regular (21), 20% VIP (6), 10% Bisnis (3). Indoor 20, Outdoor 10. Ubah sesuai kondisi kafe. */
const TIER = {
  Regular:{warna:"#7A4524",fill:"#FFFFFF",kursi:"#C9A57A",ket:"Meja nyaman untuk nongkrong, kerja santai, atau kumpul bersama."},
  VIP:{warna:"#B8860B",fill:"#FFF3CC",kursi:"#E3B94A",ket:"Area lebih privat dengan sofa dan meja besar, cocok untuk keluarga atau acara kecil."},
  Bisnis:{warna:"#2B6C86",fill:"#E3F2F8",kursi:"#7FB2C8",ket:"Meja rapat di area tenang dengan colokan listrik, cocok untuk meeting dan kerja tim."}
};
const MEJA = [
  /* Indoor: Bisnis (3) */
  {no:1,tipe:"Bisnis",kap:6,area:"Indoor",x:110,y:130},{no:2,tipe:"Bisnis",kap:8,area:"Indoor",x:290,y:130},{no:3,tipe:"Bisnis",kap:10,area:"Indoor",x:490,y:130},
  /* Indoor: VIP (4) */
  {no:4,tipe:"VIP",kap:6,area:"Indoor",x:85,y:280},{no:5,tipe:"VIP",kap:6,area:"Indoor",x:215,y:280},{no:6,tipe:"VIP",kap:6,area:"Indoor",x:345,y:280},{no:7,tipe:"VIP",kap:8,area:"Indoor",x:500,y:280},
  /* Indoor: Regular (13) */
  {no:8,tipe:"Regular",kap:2,area:"Indoor",x:70,y:410},{no:9,tipe:"Regular",kap:2,area:"Indoor",x:170,y:410},{no:10,tipe:"Regular",kap:2,area:"Indoor",x:270,y:410},{no:11,tipe:"Regular",kap:2,area:"Indoor",x:370,y:410},{no:12,tipe:"Regular",kap:2,area:"Indoor",x:470,y:410},
  {no:13,tipe:"Regular",kap:4,area:"Indoor",x:60,y:510},{no:14,tipe:"Regular",kap:4,area:"Indoor",x:150,y:510},{no:15,tipe:"Regular",kap:4,area:"Indoor",x:240,y:510},{no:16,tipe:"Regular",kap:4,area:"Indoor",x:330,y:510},{no:17,tipe:"Regular",kap:4,area:"Indoor",x:420,y:510},{no:18,tipe:"Regular",kap:4,area:"Indoor",x:510,y:510},
  {no:19,tipe:"Regular",kap:6,area:"Indoor",x:100,y:610},{no:20,tipe:"Regular",kap:6,area:"Indoor",x:260,y:610},
  /* Outdoor: VIP (2) */
  {no:21,tipe:"VIP",kap:6,area:"Outdoor",x:700,y:140},{no:22,tipe:"VIP",kap:6,area:"Outdoor",x:700,y:250},
  /* Outdoor: Regular (8) */
  {no:23,tipe:"Regular",kap:2,area:"Outdoor",x:670,y:380},{no:24,tipe:"Regular",kap:2,area:"Outdoor",x:750,y:380},{no:25,tipe:"Regular",kap:2,area:"Outdoor",x:830,y:380},
  {no:26,tipe:"Regular",kap:4,area:"Outdoor",x:690,y:480},{no:27,tipe:"Regular",kap:4,area:"Outdoor",x:810,y:480},{no:28,tipe:"Regular",kap:4,area:"Outdoor",x:690,y:570},{no:29,tipe:"Regular",kap:4,area:"Outdoor",x:810,y:570},
  {no:30,tipe:"Regular",kap:6,area:"Outdoor",x:750,y:655}
];
