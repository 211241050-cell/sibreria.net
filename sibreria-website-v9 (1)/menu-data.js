/* Data menu SIBRERIA. Format baris: *Nama|deskripsi|harga  (tanda * = andalan) */
const MENU = {
kopi:{judul:"Kopi",warna:"#7A4524",foto:"img/kopi.jpg",pos:"50% 40%",ket:"Dari espresso klasik sampai kopi susu kekinian.",data:`
Espresso|Shot tunggal, pekat dan bersih|15.000
Americano|Espresso dengan air panas|20.000
*COCOFFEE Latte|Latte dengan latte art, andalan kami|28.000
Caffè Latte|Espresso dan susu lembut|27.000
Cappuccino|Busa susu tebal, seimbang|27.000
Flat White|Susu mikro halus, kopi lebih terasa|28.000
*Kopi Susu SIBRERIA|Kopi susu gula aren racikan rumah|22.000
Es Kopi Susu|Kopi susu dingin yang segar|20.000
Cold Brew|Seduh dingin 12 jam|28.000
Mocha|Kopi, cokelat, dan susu|30.000
`},
roti:{judul:"Roti",warna:"#B8742F",foto:"img/roti.jpg",pos:"50% 50%",ket:"Bakery segar setiap hari, manis maupun gurih.",data:`
Roti Tawar Panggang|Tebal, renyah di luar, empuk di dalam|12.000
Roti Bakar Cokelat Keju|Klasik yang selalu laris|18.000
Roti Sobek Cokelat|Isi cokelat leleh|18.000
*Cinnamon Roll Kucing|Roti gulung berwajah kucing lucu|22.000
Cinnamon Roll Original|Kayu manis dan glaze gula|20.000
Croissant Butter|Berlapis, harum mentega|22.000
Croissant Almond|Isi krim almond|28.000
Pain au Chocolat|Croissant dengan batang cokelat|26.000
Bagel Cream Cheese|Bagel dengan krim keju|28.000
Roti Bawang Keju|Garlic bread gurih|18.000
`},
hotdog:{judul:"Hotdog",warna:"#C9372C",foto:"img/hotdog.jpg",pos:"50% 50%",ket:"Sosis juicy dalam roti empuk, dengan banyak varian saus.",data:`
Classic Hotdog|Sosis, saus tomat, dan mustard|15.000
Cheese Hotdog|Dengan saus keju meleleh|18.000
Jumbo Hotdog|Sosis ekstra besar|25.000
Beef Hotdog|Sosis sapi gurih|22.000
Chicken Sausage Dog|Sosis ayam yang ringan|18.000
Chili Dog|Saus cabai bertekstur daging|24.000
Spicy Sambal Dog|Sambal pedas khas rumah|20.000
Mozzarella Dog|Keju mozzarella melar|27.000
*Puppy Dog Bun|Roti hotdog berbentuk anjing, favorit anak|22.000
Corn Dog|Sosis berbalut tepung jagung|15.000
`},
cake:{judul:"Cake",warna:"#7A3E48",foto:"img/cake.jpg",pos:"50% 55%",ket:"Cake, muffin, dan kue manis untuk menemani ngopi.",data:`
*Chocolate Chip Muffin|Muffin cokelat dengan choco chip|15.000
Double Choc Muffin|Cokelat di dalam dan luar|17.000
Red Velvet Cake|Krim keju lembut|32.000
Tiramisu Cake|Kopi dan mascarpone|35.000
Cheesecake Original|Klasik, creamy|32.000
Basque Burnt Cheesecake|Gosong di atas, lumer di dalam|38.000
Brownies Fudge|Padat, cokelat pekat|20.000
Carrot Cake|Wortel dan krim keju|30.000
Chocolate Lava Cake|Cokelat cair di tengahnya|35.000
Cupcake Vanilla|Frosting vanila|15.000
`},
snack:{judul:"Snack",warna:"#C98A1B",foto:"img/snack.jpg",pos:"50% 55%",ket:"Camilan gurih untuk teman ngobrol dan ngopi.",data:`
French Fries|Kentang goreng renyah|18.000
Cheese Fries|Kentang dengan saus keju|23.000
Onion Rings|Bawang berbalut tepung|20.000
Chicken Nugget|Nugget ayam renyah|22.000
Chicken Wings|Sayap ayam bumbu|28.000
Sosis Bakar|Dibakar dengan saus|15.000
Pisang Goreng Cokelat Keju|Camilan manis gurih|20.000
Tahu Crispy|Tahu goreng tepung|15.000
Dimsum Ayam|Kukus, isi ayam|22.000
Mozzarella Sticks|Keju melar berbalut tepung|28.000
`},
dessert:{judul:"Dessert",warna:"#B5527A",foto:"img/dessert.jpg",pos:"50% 60%",ket:"Penutup manis: waffle, es krim, pudding, dan jajanan manis.",data:`
Waffle Madu|Waffle hangat dengan madu|28.000
Pancake Maple|Tumpukan pancake, sirup maple|30.000
Crepe Cokelat|Crepe tipis isi cokelat|25.000
Churros Cokelat|Churros dengan saus cokelat|25.000
Pudding Karamel|Lembut, saus karamel|18.000
Es Krim Vanila|Dua scoop vanila|20.000
Sundae Cokelat|Es krim, saus cokelat, kacang|28.000
Brownies Sundae|Brownies hangat dan es krim|35.000
Cookies Choco Chip|Renyah dan lumer|15.000
Mochi Es Krim|Mochi isi es krim|22.000
`},
lain:{judul:"Lainnya",warna:"#4F7F27",foto:"img/lainnya.jpg",pos:"50% 45%",ket:"Minuman non-kopi dan makanan berat untuk bersantai.",data:`
Matcha Latte|Matcha dan susu|30.000
Thai Tea|Teh Thailand, susu|20.000
Es Teh Lemon|Segar dan asam manis|15.000
Lemonade|Lemon, madu, dan soda|22.000
Smoothie Mangga|Mangga dan yoghurt|28.000
Chocolate Hot|Cokelat panas pekat|25.000
Spaghetti Carbonara|Saus krim dan daging|38.000
Nasi Goreng Kampung|Pedas gurih sederhana|28.000
Chicken Katsu Rice|Nasi, ayam katsu, saus|35.000
Beef Burger|Roti burger, daging sapi, keju|45.000
`}
};
const URUT = ["kopi","roti","hotdog","cake","snack","dessert","lain"];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rp = n => "Rp" + n.toLocaleString("id-ID");
const parse = k => MENU[k].data.trim().split("\n").map(l => {
  const [n,d,h] = l.split("|"); const a = n.startsWith("*");
  return {kat:k,nama:a?n.slice(1):n,desk:d||"",h:parseInt((h||"0").replace(/\./g,""),10),andalan:a};
});
const SEMUA = Object.fromEntries(URUT.map(k => [k, parse(k)]));
const CARI = {}; URUT.forEach(k => SEMUA[k].forEach(m => CARI[m.nama] = m));
