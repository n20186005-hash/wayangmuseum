// Static HTML generated only from trusted local editorial copy at build time.
import { jakarta } from './jakarta.mjs';
const oldCityTourUrl = 'https://www.viator.com/en-HK/tours/Jakarta/Private-Tour-Half-Day-Jakarta-Old-City-Tour/d4633-45894P9?pid=P00339361&mcid=42383&medium=link&campaign=wayangmuseum-old-city-tour';

export function mapGuide(locale) {
  const { t, home, routes, faq } = jakarta(locale);
  const title = t('Peta wisata Jakarta | 5 rute dari Kota Tua', 'Jakarta travel map | Five routes from Kota Tua');
  const description = t('Pilih satu dari lima rute Jakarta. Bandingkan waktu, tiket dan perjalanan dari Kota Tua ke Menteng, Ancol atau Setu Babakan.', 'Pick one of five Jakarta routes. Compare stops, tickets and travel times from Kota Tua to Menteng, Ancol or Setu Babakan.');
  const list = routes.map((r,i) => `<li><a href="#r${i+1}"><b style="background:${r.color}">${i+1}</b> ${r.name} · ${r.area}</a>
    <span>${r.stops.map(s=>s[0]).join(' → ')}</span></li>`).join('');
  const hint = t('Geser peta atau fokuskan lalu gunakan tombol panah. Urutan lengkap ada di daftar.', 'Swipe the map or focus it and use arrow keys. The list gives the full stop order.');
  // North to south by district. Each independent strip shows visit order.
  const strips = [2,3,0,1,4].map((i,row) => {
    const r = routes[i];
    return `<g transform="translate(0 ${80+row*108})">
      <text x="18" y="0" fill="${r.color}" font-weight="700">${i+1} · ${r.name} / ${r.area}</text>
      <path d="M90 31 Q147 10 270 31 T450 31" fill="none" stroke="${r.color}" stroke-width="3" stroke-dasharray="7 5"/>
      ${r.stops.map(([name],j)=>`<g transform="translate(${90+j*180} 31)">
        <circle r="14" fill="${r.color}"/><text y="5" fill="white" text-anchor="middle">${j+1}</text>
        <text y="40" text-anchor="middle" fill="#162649">${name.replace('Amfiteater Setu Babakan',t('Amfiteater','Amphitheatre')).replace('Museum Sejarah Jakarta','Museum Sejarah')}</text>
      </g>`).join('')}</g>`;
  }).join('');
  const tour = locale === 'en' ? `<aside><h3>Prefer a private guide?</h3>
    <p>Compare the English-language Old City tour if you want help connecting the two museum collections. Check pickup, museum openings and access needs before booking. The operator sets the order. You can also walk the square independently and buy tickets separately.</p>
    <p id="commission">We may earn a commission if you book through this affiliate link. Read <a href="/en/privacy/">our privacy policy</a> and <a href="https://www.viator.com/support/privacyPolicy">Viator’s privacy policy</a>.</p>
    <a class="reserve" href="${oldCityTourUrl.replaceAll('&','&amp;')}" rel="sponsored" aria-describedby="commission">View the Old City tour on Viator</a></aside>` :
    '<aside><h3>Ingin ditemani pemandu?</h3><p>Tanyakan ketersediaan pemandu berbahasa Indonesia di loket sebelum membeli tiket. Untuk kunjungan mandiri, mulai dari alun-alun dan beli tiket di masing-masing museum.</p></aside>';
  const body = `<main id="konten" class="jakarta">
    <header><p class="eyebrow">Kota Tua / Jakarta</p>
    <h1>${t('Peta Jakarta untuk lima cara berkeliling','Jakarta in five routes')}</h1>
    <p>${t('Pilih satu rute per hari agar waktu kunjungan tidak habis di jalan. Tetap di Kota Tua untuk dua museum, cari pepohonan di Menteng, pilih pantai atau akuarium di Ancol, atau naik kereta ke selatan untuk mengenal budaya Betawi.', 'Pick one route per day to keep travel from taking over. Stay in Kota Tua for two museums, head to Menteng for shade, choose the shore or aquarium in Ancol, or take the train south for Betawi culture.')}</p></header>
    <div class="atlas"><figure><figcaption id="instructions">${hint}</figcaption>
      <div role="region" tabindex="0" aria-label="${t('Peta rute Jakarta','Jakarta route map')}" aria-describedby="instructions">
        <svg role="img" aria-labelledby="diagram" viewBox="0 0 540 610" width="540" height="610" font-family="Arial,sans-serif" font-size="15">
          <title id="diagram">${t('Wilayah dari utara ke selatan. Tiap garis mengikuti urutan kunjungan, tanpa skala.', 'Districts from north to south. Each line follows visit order, not to scale.')}</title>
          <rect width="540" height="610" fill="#fffbef"/>
          <path d="M0 44 Q52 24 106 40 T216 42 T322 40 T430 40 T540 38 V0 H0Z" fill="#a4dce4"/>
          <text x="18" y="25" fill="#162649">↑ ${t('Utara · Teluk Jakarta','North · Jakarta Bay')}</text>
          ${strips}
        </svg>
      </div></figure>
      <nav aria-label="${t('Daftar rute','Route index')}"><ol>${list}</ol></nav>
    </div>
    <p>${t('Skema dari utara ke selatan. Garis menunjukkan urutan, bukan jarak. Durasi adalah perkiraan dengan jeda, dari titik awal yang disebut sampai perhentian akhir, kecuali bila perjalanan pulang disebutkan. Tambah waktu saat macet.', 'Schematic from north to south. Lines show sequence, not distance. Estimates include breaks and run from the stated start to the last stop unless a return is specified. Allow extra time in traffic.')}</p>
    ${routes.map((r,i)=>`<section id="r${i+1}" style="border-color:${r.color}">
      <h2>${i+1}. ${r.name} · ${r.area}</h2><p>${r.plan}</p>
      <ol>${r.stops.map(([name,path,copy])=>`<li><h3>${path===null?name:`<a href="${home+path}">${name}</a>`}</h3><p>${copy}</p></li>`).join('')}</ol>
      <p>${r.tip} <a href="${r.source}">${r.label}</a></p>${i===0?tour:''}
    </section>`).join('')}
    <section><h2>${t('Sebelum berangkat','Before you go')}</h2>
    <p>${t('Saat musim hujan cek prakiraan pagi. Cek jam buka dan tiket bertanggal sebelum akhir pekan. Simpan salinan paspor, visa bila perlu, asuransi dan tiket secara luring. Siapkan kartu uang elektronik bersaldo untuk KRL, uang kecil untuk warung dan kartu bank bila diterima. Unduh peta sebelum meninggalkan Wi-Fi dan bawa adaptor tipe C atau F.', 'In the rainy season check the morning forecast. Check opening times and dated tickets before the weekend. Save offline copies of your passport, visa if required, insurance and tickets. Bring a topped-up electronic money card for trains, small notes for stalls and a bank card where accepted. Download maps on Wi-Fi and pack a type C or F adapter.')}</p>
    <p>${t('Jaga tas di keramaian. Kenakan pakaian sopan di tempat ibadah dan cek biaya layanan sebelum memberi tip. Darurat Jakarta', 'Keep bags close in crowds. Dress modestly at places of worship and check service charges before tipping. Jakarta emergencies')} · <a href="https://www.jakarta.go.id/services/layanan-darurat-new">112</a></p>
    <a href="${home}itinerary-setengah-hari-kota-tua/">${t('Setengah hari di Kota Tua','Half a day in Kota Tua')}</a></section>
    <section><h2>${t('Tanya jawab','Common questions')}</h2>
    ${faq.map(([q,a])=>`<h3>${q}</h3><p>${a}</p>`).join('')}</section>
  </main>`;
  return {title, description, body};
}
