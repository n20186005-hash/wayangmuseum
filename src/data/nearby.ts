import { harborRouteSlug, harborRouteStops } from './kali-besar-route';
import type { Locale } from './site';
import type { TopicContent } from './topics';
import places from './nearby-places.json';
import legacyPhotos from './nearby-photos.json';

const official = 'https://www.indonesia.travel/id/id/travel-ideas/heritage/explore-jakarta-kota-tua-today-s-old-batavia';
const dharma = 'https://enjoy.jakarta.go.id/article/vihara-dharma-bhakti-menelusuri-jejak-pecinan-jakarta-sejak-1650';

const organizations: Record<string, [string, string]> = {
  'museum-wayang': ['Dinas Kebudayaan Provinsi DKI Jakarta', 'DKI Jakarta Culture Department'],
  'museum-sejarah-jakarta': ['Dinas Kebudayaan Provinsi DKI Jakarta', 'DKI Jakarta Culture Department'],
  'museum-seni-rupa-dan-keramik': ['Dinas Kebudayaan Provinsi DKI Jakarta', 'DKI Jakarta Culture Department'],
  'museum-bahari': ['Dinas Kebudayaan Provinsi DKI Jakarta', 'DKI Jakarta Culture Department'],
  'museum-tekstil': ['Dinas Kebudayaan Provinsi DKI Jakarta', 'DKI Jakarta Culture Department'],
  'museum-prasasti': ['Dinas Kebudayaan Provinsi DKI Jakarta', 'DKI Jakarta Culture Department'],
  'museum-bank-indonesia': ['Bank Indonesia', 'Bank Indonesia'],
  'museum-bank-mandiri': ['Bank Mandiri', 'Bank Mandiri'],
  'stasiun-jakarta-kota': ['KAI Commuter (layanan KRL)', 'KAI Commuter (KRL services)'],
  'museum-nasional': ['Indonesian Heritage Agency', 'Indonesian Heritage Agency'],
  'galeri-nasional': ['Indonesian Heritage Agency', 'Indonesian Heritage Agency'],
  'dunia-fantasi': ['Ancol Taman Impian', 'Ancol Taman Impian'],
  'seaworld-ancol': ['Ancol Taman Impian', 'Ancol Taman Impian'],
};

const localSources: Record<string, string> = {
  'vihara-dharma-bhakti': dharma,
  'museum-macan': 'https://www.museummacan.org/visit',
  'museum-nasional': 'https://www.museumnasional.or.id/',
  'galeri-nasional': 'https://gni.kemdikbud.go.id/',
  'dunia-fantasi': 'https://www.ancol.com/',
  'seaworld-ancol': 'https://www.ancol.com/',
};

const ratings: Record<string, { id: string; en: string; source: string }> = {
  'taman-fatahillah': {
    id: '4,6 / 5 · 30.002 ulasan · November 2026',
    en: '4.6 / 5 · 30,002 reviews · November 2026',
    source: 'https://dotryvisit.com/jakarta/p/taman-fatahillah-tp0z',
  },
  'museum-sejarah-jakarta': {
    id: '4,6 / 5 · 22.916 ulasan · 19 Oktober 2026',
    en: '4.6 / 5 · 22,916 reviews · 19 October 2026',
    source: 'https://jakartahistory.com/',
  },
  'museum-bank-indonesia': {
    id: '4,7 / 5 · 11.673 ulasan · Desember 2026',
    en: '4.7 / 5 · 11,673 reviews · December 2026',
    source: 'https://dotryvisit.com/jakarta/p/museum-bank-indonesia-1hdn',
  },
  'museum-bank-mandiri': {
    id: '4,7 / 5 · 2.970 ulasan · Desember 2026',
    en: '4.7 / 5 · 2,970 reviews · December 2026',
    source: 'https://dotryvisit.com/jakarta/p/museum-mandiri-83pv',
  },
};

const access: Record<string, [string, string]> = {
  'taman-fatahillah': ['Ruang publik · 24 jam · gratis', 'Public square · open 24 hours · free'],
  'museum-sejarah-jakarta': ['Selasa–Jumat 09.00–15.00, Sabtu–Minggu 09.00–20.00, Senin tutup. Dewasa WNI Rp15.000, pelajar/mahasiswa WNI Rp5.000, WNA Rp50.000.', 'Tuesday–Friday 09:00–15:00, Saturday–Sunday 09:00–20:00, closed Monday. Indonesian adults Rp15,000, Indonesian school and university students Rp5,000, international visitors Rp50,000.'],
  'jembatan-kota-intan': ['Pandangan dari trotoar umum di tepi kanal; ikuti pembatas pada jembatan.', 'View from the public canal-side pavement and observe any barriers on the bridge.'],
  'toko-merah': ['Fasad dapat dilihat dari tepi Kali Besar.', 'The facade is visible from the banks of Kali Besar.'],
  'museum-seni-rupa-dan-keramik': ['Masuk melalui Jalan Pos Kota No. 2; lihat jadwal dan tarif berdasarkan jenis pengunjung pada profil museum.', 'Enter from Jalan Pos Kota No. 2. See the museum profile for schedules and ticket categories.'],
  'museum-bank-indonesia': ['Pintu masuk di Jalan Pintu Besar Utara No. 3; buka halaman layanan museum untuk jadwal dan ketentuan kunjungan.', 'Enter from Jalan Pintu Besar Utara No. 3. See the museum’s visitor service page for hours and entry rules.'],
  'museum-bank-mandiri': ['Masuk dari Jalan Lapangan Stasiun No. 1. Gunakan loket Museum Mandiri untuk kunjungan ke gedung ini.', 'Enter from Jalan Lapangan Stasiun No. 1. Use the Museum Mandiri ticket counter for this building.'],
  'kawasan-kali-besar': ['Jalur publik di tepi kanal; gunakan penyeberangan resmi untuk pindah sisi.', 'Use public paths along the canal and marked crossings to change sides.'],
  'stasiun-jakarta-kota': ['Hall stasiun dan layanan KRL; siapkan kartu yang diterima sebelum masuk peron.', 'Station hall and KRL services. Have an accepted fare card ready before entering the platform area.'],
  'museum-bahari': ['Pintu masuk di Jalan Pasar Ikan No. 1. Siapkan tiket tersendiri untuk museum.', 'Enter from Jalan Pasar Ikan No. 1. Plan for separate museum admission.'],
  'museum-prasasti': ['Masuk melalui gerbang utama di Jalan Tanah Abang I No. 1. Area parkir depan terbatas.', 'Use the main gate at Jalan Tanah Abang I No. 1. Front parking is limited.'],
  'museum-macan': ['Lihat pilihan tanggal, sesi dan harga pada halaman kunjungan museum.', 'See dates, sessions and ticket prices on the museum’s visitor page.'],
  'museum-nasional': ['Lihat sesi dan kategori tiket pada situs museum.', 'See sessions and ticket categories on the museum website.'],
  'dunia-fantasi': ['Periksa tiket gerbang Ancol dan tiket wahana Dufan pada saat memilih tanggal.', 'Check both Ancol gate admission and Dufan admission when selecting a date.'],
  'seaworld-ancol': ['Periksa tiket gerbang Ancol dan tiket akuarium pada saat memilih tanggal.', 'Check both Ancol gate admission and aquarium admission when selecting a date.'],
};

const connections: Record<string, [string, string]> = {
  'kota-tua': ['Dari Museum Wayang, lanjutkan berjalan kaki melalui Taman Fatahillah. Buka petunjuk jalan kaki untuk memilih lintasan terakhir ke pin tujuan.', 'Walk from Museum Wayang via Fatahillah Square. Use walking directions for the final leg to the individual pin.'],
  pesisir: ['Untuk kawasan pelabuhan, lanjutkan dari Kota Tua menuju Penjaringan. Untuk Marunda, gunakan kendaraan dan atur titik turun langsung di kampung tujuan.', 'For the harbour district, continue from Kota Tua toward Penjaringan. For Marunda, take a vehicle and set your drop-off in the destination neighbourhood.'],
  glodok: ['Berjalan ke selatan dari Stasiun Jakarta Kota menuju Jalan Pancoran, atau turun di Halte Glodok. Lanjutkan dengan berjalan kaki untuk ruas di dalam kampung.', 'Walk south from Jakarta Kota Station toward Jalan Pancoran, or get off at Glodok bus stop. Walk the last leg through the neighbourhood.'],
  pusat: ['Berangkat dari Jakarta Kota ke pusat Jakarta dengan angkutan umum atau kendaraan. Gunakan pin lokasi untuk menentukan titik turun dan ruas jalan kaki terakhir.', 'Head from Jakarta Kota to Central Jakarta by transit or car. Use the individual map pin to choose your drop-off and final walk.'],
  barat: ['Jadwalkan perjalanan tersendiri dari Kota Tua dan gunakan pin tempat tujuan untuk menentukan titik turun.', 'Plan a separate transfer from Kota Tua and use the destination pin to choose your drop-off.'],
  ancol: ['Lanjutkan ke kawasan Ancol dengan kendaraan atau transportasi umum, lalu arahkan perjalanan ke pintu atraksi yang tertera di tiket.', 'Travel to the Ancol complex by car or transit, then head to the attraction entrance shown on your ticket.'],
  pulau: ['Atur perjalanan perahu dengan operator dan pastikan pulau ini tercantum pada rute sebelum menuju dermaga.', 'Arrange a boat trip and confirm this island is on the itinerary before heading to the pier.'],
};

const legacy: Record<string, [string, string, string, string]> = {
  'taman-fatahillah': ['Taman Fatahillah', 'Fatahillah Square', 'Pinangsia, Jakarta Barat', official],
  'museum-sejarah-jakarta': ['Museum Sejarah Jakarta', 'Jakarta History Museum', 'Jalan Taman Fatahillah, Pinangsia', official],
  'museum-seni-rupa-dan-keramik': ['Museum Seni Rupa dan Keramik', 'Fine Arts and Ceramics Museum', 'Jalan Pos Kota No. 2, Pinangsia', 'https://dinaskebudayaan.jakarta.go.id/museum/museum-seni-rupa-keramik'],
  'museum-bank-indonesia': ['Museum Bank Indonesia', 'Bank Indonesia Museum', 'Jalan Pintu Besar Utara, Pinangsia', 'https://www.bi.go.id/id/layanan/museum-bi/default.aspx'],
  'museum-bank-mandiri': ['Museum Bank Mandiri', 'Bank Mandiri Museum', 'Jalan Lapangan Stasiun, Pinangsia', 'https://www.bankmandiri.co.id/'],
  'kawasan-kali-besar': ['Kali Besar Kota Tua', 'Kali Besar Canal', 'Jalan Kali Besar, Pinangsia', official],
  'stasiun-jakarta-kota': ['Stasiun Jakarta Kota', 'Jakarta Kota Station', 'Jalan Stasiun Kota, Pinangsia', 'https://commuterline.id/'],
  'museum-bahari': ['Museum Bahari', 'Maritime Museum', 'Jalan Pasar Ikan No. 1, Penjaringan', 'https://dinaskebudayaan.jakarta.go.id/museum-bahari'],
};

function maps(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function destination(slug: string, locale: Locale) {
  const lang = locale === 'id' ? 0 : 1;
  const place = places.find(place => place.slug === slug);
  const oldKey = slug.startsWith('museum-wayang-dan-') ? slug.slice('museum-wayang-dan-'.length) : '';
  const old = legacy[oldKey];
  if (!place && !old) return undefined;

  const label = place ? (lang ? place.en : place.id) : old[lang];
  const location = place?.address ?? old[2];
  const query = `${place?.id ?? old[0]}, ${location}, Jakarta, Indonesia`;
  const area = place?.area ?? (oldKey === 'museum-bahari' ? 'pesisir' : 'kota-tua');
  const key = place?.slug ?? oldKey;
  const photo = place?.photo ?? (legacyPhotos as Record<string, string>)[oldKey];
  return {
    label,
    location,
    map: maps(query),
    directions: `https://www.google.com/maps/dir/?api=1&origin=Museum+Wayang%2C+Jakarta&destination=${encodeURIComponent(query)}&travelmode=${area === 'kota-tua' || area === 'glodok' ? 'walking' : 'transit'}`,
    access: access[place?.slug ?? oldKey]?.[lang],
    transport: place && ['rumah-si-pitung', 'masjid-al-alam-marunda'].includes(place.slug)
      ? (lang ? 'Set a drop-off in the old village in Marunda. Walk the final stretch between the stilt house and the mosque.' : 'Atur titik turun di kampung lama Marunda. Lanjutkan berjalan kaki antara rumah panggung dan masjid.')
      : connections[area][lang],
    manager: organizations[place?.slug ?? oldKey]?.[lang],
    source: place ? (localSources[place.slug] ?? place.reference) : old[3],
    rating: ratings[key],
    photo: photo ? { path: `/assets/nearby/${key}.webp`, source: photo } : undefined,
    isNew: Boolean(place),
  };
}

export function nearbyTopics(locale: Locale): Record<string, TopicContent> {
  const id = locale === 'id';
  const route = id ? 'itinerary-setengah-hari-kota-tua' : 'itinerary-sehari-di-kota-tua';
  return Object.fromEntries(places.map(place => {
    const { slug, address, area } = place;
    const name = id ? place.id : place.en;
    const detail = id ? place.detailId : place.detailEn;
    const tip = id ? place.tipId : place.tipEn;
    const approach = destination(slug, locale)!.transport;
    const related = places.filter(other => other.area === area && other.slug !== slug).slice(0, 3).map(other => other.slug);
    const quickVisit = ({
      'kota-tua': ['Gabungkan dengan satu museum di sekitar Taman Fatahillah. Untuk rute singkat, selesaikan bagian di alun-alun sebelum berjalan ke kanal.', 'Pair this stop with one museum around Fatahillah Square. On a short outing, finish around the square before heading toward the canal.'],
      glodok: ['Mulai dari Jalan Pancoran, lanjutkan ke tujuan ini, lalu gunakan Jalan Kemenangan untuk kembali ke koridor utama.', 'Start on Jalan Pancoran, visit this stop, then use Jalan Kemenangan to return to the main road.'],
      pesisir: ['Pisahkan waktu perjalanan dari waktu di lokasi. Jika meneruskan ke Museum Bahari, masukkan Jalan Pasar Ikan sebagai tujuan berikutnya.', 'Allow for travel separately from time on site. If continuing to the Maritime Museum, use Jalan Pasar Ikan as the next destination.'],
      pusat: ['Pasangkan dengan satu tempat terdekat saja bila berangkat dari Kota Tua setelah makan siang. Simpan waktu untuk perjalanan kembali.', 'Pair this with just one nearby stop if leaving Kota Tua after lunch. Allow time for the return journey.'],
      barat: ['Jadikan tempat ini tujuan utama, lalu tentukan waktu kembali berdasarkan lalu lintas menuju Kota Tua.', 'Make this your main stop and choose a return time with Kota Tua traffic in mind.'],
      ancol: ['Selesaikan tiket kawasan dan tiket atraksi sebelum menambah tujuan lain di Ancol pada hari yang sama.', 'Sort out gate and attraction tickets before adding another Ancol stop on the same day.'],
    } as Record<string, [string, string]>)[area];
    const pair = quickVisit?.[id ? 0 : 1] ?? approach;
    return [slug, {
      slug, group: 'nearby',
      title: id ? `${name}, Jakarta — lokasi dan panduan kunjungan` : `${name}, Jakarta — location and visitor guide`,
      description: detail,
      h1: name,
      lead: detail,
      updated: '',
      sections: [
        { id: 'rencana', heading: id ? 'Yang bisa dilihat dan dilakukan' : 'What to see and do', paragraphs: [tip] },
        { id: 'kombinasi', heading: id ? 'Rencana singgah' : 'How to fit this stop into your day', paragraphs: [pair] },
      ],
      faq: id ? [
        { q: `Di mana ${name}?`, a: `Tuju ${address}, Jakarta. Tombol peta membuka pencarian lokasi ini.` },
        { q: 'Bagaimana cara menuju lokasi dari Museum Wayang?', a: approach },
        { q: 'Apa yang sebaiknya diprioritaskan saat berkunjung?', a: tip },
        { q: 'Bagaimana memasukkan tempat ini dalam rute?', a: pair },
        { q: 'Di mana melihat foto tempat ini?', a: 'Lihat foto di bagian informasi kunjungan dan buka tautan Wikimedia Commons untuk keterangan pengambilan foto.' },
      ] : [
        { q: `Where is ${name}?`, a: `Head to ${address}, Jakarta. The map link opens a search for this location.` },
        { q: 'How do I get there from the Wayang Museum?', a: approach },
        { q: 'What should I prioritise during a visit?', a: tip },
        { q: 'How can I fit this place into my itinerary?', a: pair },
        { q: 'Where can I see a photo of the destination?', a: 'See the image in Visitor information and open its Wikimedia Commons link for the photo details.' },
      ],
      related: [...(harborRouteStops.includes(slug) ? [harborRouteSlug] : []), ...related, route],
      sources: [{ label: name, href: place.reference }, ...(localSources[slug] ? [{ label: id ? 'Informasi pengunjung' : 'Visitor information', href: localSources[slug] }] : [])],
    } satisfies TopicContent];
  }));
}
