/* Logo halal: pakai img/halal.png jika ada (logo resmi), jika tidak pakai lencana halal sederhana */
(function(){
  const generik='<svg class="halal-svg" viewBox="0 0 100 100" role="img" aria-label="Logo Halal"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#4F7F27" stroke-width="5"/><circle cx="50" cy="50" r="38" fill="none" stroke="#4F7F27" stroke-width="1.5"/><text x="50" y="47" text-anchor="middle" font-size="26" font-weight="700" fill="#4F7F27" font-family="Tahoma,Arial,sans-serif">حلال</text><text x="50" y="68" text-anchor="middle" font-size="13" font-weight="700" letter-spacing="1.5" fill="#3B2112" font-family="Arial,sans-serif">HALAL</text></svg>';
  const slots=document.querySelectorAll("[data-halal]");
  const p=new Image();
  p.onload=()=>slots.forEach(s=>{s.innerHTML='<img src="img/halal.png" alt="Logo Halal">';});
  p.onerror=()=>slots.forEach(s=>{s.innerHTML=generik;});
  p.src="img/halal.png";
})();
