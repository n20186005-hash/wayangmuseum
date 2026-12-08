import type { Locale } from './site';
import type { TopicContent } from './topics';

export const harborRouteSlug = 'rute-kali-besar-sunda-kelapa';
export const harborRouteStops = [
  'museum-wayang-dan-taman-fatahillah',
  'toko-merah',
  'jembatan-kota-intan',
  'pelabuhan-sunda-kelapa',
];

const cityGuide = 'https://enjoy.jakarta.go.id/article/toko-merah-jakarta-spot-ikonik-kota-tua-yang-jadi-kafe';
const tourismGuide = 'https://elibrary.kemenpar.go.id/storage/app/uploads/public/668/22c/920/66822c920126a917995581.pdf#page=13';

const copy = {
  id: {
    title: 'Rute Setengah Hari Kota Tua Jakarta: Kali Besar hingga Sunda Kelapa',
    description: 'Rute Taman Fatahillah, Toko Merah, Jembatan Kota Intan dan Sunda Kelapa. Lihat durasi tiap singgah, titik naik kendaraan dan pilihan rute singkat.',
    h1: 'Setengah hari dari Kota Tua ke Sunda Kelapa',
    lead: 'Mulai di Taman Fatahillah, jalan kaki ke Toko Merah dan Jembatan Kota Intan, lalu lanjutkan ke Pelabuhan Sunda Kelapa. Siapkan sekitar 2½–3 jam, termasuk waktu berpindah dan rehat singkat.',
    sections: [
      { id: 'ringkasan', heading: 'Pembagian waktu dan pilihan rute', bullets: [
        'Taman Fatahillah 25–35 menit, Toko Merah 15–20 menit, Jembatan Kota Intan 10–15 menit, Pelabuhan Sunda Kelapa 35–45 menit.',
        'Jalan kaki hingga Jembatan Kota Intan. Dari jembatan, pilih kendaraan ke pintu publik pelabuhan bila cuaca panas, hujan, atau rombongan ingin menghemat tenaga.',
        'Jika tersisa 60–90 menit, akhiri perjalanan di jembatan dan simpan pelabuhan untuk kunjungan lain. Jika pelabuhan tujuan utama, cukup foto fasad Toko Merah dan lewati singgah di jembatan.',
      ]},
      { id: 'fatahillah', heading: '1. Taman Fatahillah · 25–35 menit', paragraphs: [
        'Jika tiba dengan KRL, turun di Stasiun Jakarta Kota dan ikuti arah Kota Tua. Temui rombongan di sisi barat alun-alun dekat Museum Wayang. Seberangi ruang terbuka untuk melihat bekas balai kota dari depan, lalu keluar menuju Kali Besar.',
      ]},
      { id: 'toko-merah', heading: '2. Toko Merah · 15–20 menit', paragraphs: [
        'Tuju Jalan Kali Besar Barat No. 11. Amati jendela tinggi dan susunan bata merah dari trotoar. Dari sisi seberang kanal, seluruh fasad lebih mudah masuk ke bingkai. Singgah di kafe menambah waktu di luar perkiraan ini.',
      ]},
      { id: 'kota-intan', heading: '3. Jembatan Kota Intan · 10–15 menit', paragraphs: [
        'Ikuti kanal ke utara menuju jembatan angkat. Lihat rangka kayu dan rantainya dari trotoar tepi air. Ini titik terakhir untuk berjalan santai di inti Kota Tua dan tempat yang praktis untuk memutuskan apakah lanjut dengan kendaraan.',
      ]},
      { id: 'sunda-kelapa', heading: '4. Pelabuhan Sunda Kelapa · 35–45 menit', paragraphs: [
        'Dari sekitar jembatan, pilih titik jemput di jalan yang bisa dimasuki kendaraan dan arahkan pengemudi ke pintu publik Pelabuhan Sunda Kelapa. Jika memilih berjalan, ikuti rute pejalan kaki pada peta sampai pintu pelabuhan. Sisakan waktu untuk perjalanan pulang.',
        'Amati kapal kayu dari area yang dibuka bagi pengunjung. Tetap di luar jalur truk, tali tambat, dan area bongkar muat.',
      ]},
    ],
    faq: [
      { q: 'Berapa lama rute ini?', a: 'Siapkan 2½–3 jam untuk empat titik, perpindahan, dan rehat singkat. Tambahkan waktu bila masuk museum atau makan di Toko Merah.' },
      { q: 'Di mana sebaiknya beralih ke kendaraan?', a: 'Sesudah melihat Jembatan Kota Intan. Atur titik jemput di ruas yang bisa dimasuki kendaraan dan pilih pintu publik pelabuhan sebagai tujuan.' },
      { q: 'Apa pilihan terbaik jika hanya punya satu jam?', a: 'Fokus pada alun-alun dan fasad Toko Merah. Tambahkan jembatan bila waktu masih cukup dan simpan pelabuhan untuk lain hari.' },
      { q: 'Apakah perlu menyeberangi jembatan untuk melanjutkan?', a: 'Rangka dan rantai terlihat dari tepi kanal. Untuk meneruskan perjalanan, gunakan trotoar dan penyeberangan yang dibuka.' },
      { q: 'Apakah rute ini mencakup tiket masuk museum?', a: 'Waktu rute mencakup singgah di alun-alun dan melihat fasad. Tambahkan waktu dan tiket tersendiri jika ingin masuk ke Museum Wayang atau Museum Sejarah Jakarta.' },
    ],
    sources: [{ label: 'Jakarta Tourism · Toko Merah dan akses dari Kota Tua', href: cityGuide }, { label: 'Kementerian Pariwisata · Kota Tua dan Sunda Kelapa', href: tourismGuide }],
  },
  en: {
    title: 'Jakarta Old Town Half-Day Itinerary: Kali Besar to Sunda Kelapa',
    description: 'Visit Fatahillah Square, Toko Merah, Kota Intan Bridge and Sunda Kelapa Harbour. See stop-by-stop timings, when to take a ride and where to shorten the route.',
    h1: 'Half a day from Old Town to Sunda Kelapa',
    lead: 'Start at Fatahillah Square, walk to Toko Merah and Kota Intan Bridge, then continue to Sunda Kelapa Harbour. Allow about 2½–3 hours, including transfers and a short break.',
    sections: [
      { id: 'ringkasan', heading: 'Stop timings and route options', bullets: [
        'Fatahillah Square 25–35 minutes, Toko Merah 15–20 minutes, Kota Intan Bridge 10–15 minutes, Sunda Kelapa Harbour 35–45 minutes.',
        'Walk as far as Kota Intan Bridge. From the bridge, take a ride to the public harbour entrance in hot or wet weather, or if the group wants to save its energy.',
        'With 60–90 minutes left, finish at the bridge and save the harbour for another visit. If the harbour is your priority, take a quick facade photo at Toko Merah and skip the bridge stop.',
      ]},
      { id: 'fatahillah', heading: '1. Fatahillah Square · 25–35 minutes', paragraphs: [
        'If arriving by KRL commuter train, get off at Jakarta Kota Station and follow signs for Kota Tua. Meet your group on the west side of the square near the Wayang Museum. Cross the open square for a view of the former town hall, then head toward Kali Besar.',
      ]},
      { id: 'toko-merah', heading: '2. Toko Merah · 15–20 minutes', paragraphs: [
        'Head to Jalan Kali Besar Barat No. 11. Look for the tall windows and red brickwork from the pavement. The opposite bank offers a full view of the facade. Allow extra time if you stop at the café.',
      ]},
      { id: 'kota-intan', heading: '3. Kota Intan Bridge · 10–15 minutes', paragraphs: [
        'Follow the canal north to the drawbridge. Look at the timber frame and lifting chains from the waterside pavement. This is the final stop in the compact Old Town core and a good point to decide whether to continue by car.',
      ]},
      { id: 'sunda-kelapa', heading: '4. Sunda Kelapa Harbour · 35–45 minutes', paragraphs: [
        'From the bridge area, choose a pickup point on a street vehicles can enter and set the public Sunda Kelapa Harbour entrance as your destination. If you choose to walk, use the pedestrian route to the harbour entrance on your map. Leave time for the return trip.',
        'View the wooden ships from areas open to visitors. Stay clear of truck lanes, mooring lines and cargo operations.',
      ]},
    ],
    faq: [
      { q: 'How long does the route take?', a: 'Allow 2½–3 hours for four stops, transfers and a short break. Add time if you visit a museum or eat at Toko Merah.' },
      { q: 'Where should I switch from walking to a ride?', a: 'After Kota Intan Bridge. Choose a pickup point on a street vehicles can enter and use the public harbour entrance as your destination.' },
      { q: 'What if I only have an hour?', a: 'Focus on the square and the Toko Merah facade. Add the bridge if time allows and save the harbour for another visit.' },
      { q: 'Do I need to cross the drawbridge to continue?', a: 'You can see the timber frame and chains from the bank. Use open pavements and crossings to continue your walk.' },
      { q: 'Does this plan include museum admission?', a: 'The timings cover the square and exterior stops. Budget extra time and a separate ticket for the Wayang Museum or Jakarta History Museum.' },
    ],
    sources: [{ label: 'Jakarta Tourism · Toko Merah and Old Town access', href: cityGuide }, { label: 'Ministry of Tourism · Old Town and Sunda Kelapa', href: tourismGuide }],
  },
} satisfies Record<Locale, Pick<TopicContent, 'title' | 'description' | 'h1' | 'lead' | 'sections' | 'faq' | 'sources'>>;

export function harborRoute(locale: Locale): TopicContent {
  return { ...copy[locale], slug: harborRouteSlug, group: 'route', updated: '', related: harborRouteStops };
}
