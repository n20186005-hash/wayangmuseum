import type { Locale } from './site';

interface Management {
  id: string;
  en: string;
  source: string;
}

const culturePlan = 'https://dinaskebudayaan.jakarta.go.id/content/unduhlainnya_2025/Rencana-Strategis-Dinas-Kebudayaan-Provinsi-DKI-Jakarta-2023-2026.pdf';
const heritagePortfolio = 'https://iha.kemenbud.go.id/portfolio/';
const ancol = 'https://www.ancol.com/';
const marunda = 'https://utara.jakarta.go.id/unit/suku-dinas-pariwisata-dan-ekonomi-kreatif/foto/6562-silaturahmi-dan-diskusi-pengembasan-kawasan-wisata-unggulan-jakarta-utara';

const management: Record<string, Management> = {
  'jembatan-kota-intan': {
    id: 'Unit Pengelola Kawasan (UPK) Kota Tua ikut menangani pemeliharaan ruang publik di sekitar jembatan bersama instansi Pemprov DKI Jakarta.',
    en: 'The Kota Tua area management unit helps maintain public space around the bridge alongside Jakarta government agencies.',
    source: 'https://www.beritajakarta.id/read/155265/petugas-gabungan-bersihkan-abu-vulkanik-di-kawasan-kota-tua',
  },
  'toko-merah': {
    id: 'Rode Winkel Coffee & Savoury mengoperasikan bagian gedung yang dibuka sebagai kafe dan melayani pengunjung di ruang tersebut.',
    en: 'Rode Winkel Coffee & Savoury operates the part of the building open as a café and looks after guests in those rooms.',
    source: 'https://enjoy.jakarta.go.id/article/toko-merah-jakarta-spot-ikonik-kota-tua-yang-jadi-kafe',
  },
  'gereja-sion': {
    id: 'Gereja Sion digunakan oleh jemaat Gereja Protestan di Indonesia bagian Barat (GPIB), yang menyelenggarakan ibadah di sini.',
    en: 'The Protestant Church in Western Indonesia (GPIB) congregation holds services at Sion Church.',
    source: 'https://gpib.or.id/hut-ke-78-gpib-dan-331-tahun-gereja-sion-pendeta-nitis-gereja-hadir-bukan-untuk-dirinya-sendiri-tetapi-untuk-dunia/',
  },
  'cafe-batavia': {
    id: 'Tim Café Batavia melayani tamu dan reservasi restoran di bangunan bersejarah ini.',
    en: 'The Café Batavia team handles dining and reservations in this historic building.',
    source: 'https://www.cafebatavia.com/',
  },
  'kota-pos': {
    id: 'Pos Indonesia menggunakan bangunan ini sebagai kantor pos di Taman Fatahillah. Untuk layanan pos, gunakan pintu pelanggan.',
    en: 'Pos Indonesia uses this building as its post office at Fatahillah Square. For postal services, use the customer entrance.',
    source: 'https://travel.detik.com/travel-news/d-8512262/brievenbus-dan-kisah-gedung-pos-tinggalan-belanda-di-kota-tua',
  },
  'pelabuhan-sunda-kelapa': {
    id: 'Pelindo Regional 2 Cabang Sunda Kelapa mengelola fasilitas pelabuhan. KSOP Kelas III Sunda Kelapa menjalankan pengawasan pelayaran.',
    en: 'Pelindo Region 2’s Sunda Kelapa branch manages port facilities. The Class III Sunda Kelapa harbourmaster office oversees shipping.',
    source: 'https://maritimhub.kemenhub.go.id/publikasi/berita/jelang-angkutan-nataru-20262027-kepala-ksop-kelas-iii-sunda-kelapa-tinjau-langsung-kesiapan-pelayanan-kapal-penumpang-di-pelabuhan-sunda-kelapa',
  },
  'menara-syahbandar': {
    id: 'Menara merupakan bagian dari kawasan Museum Bahari. Layanan kunjungan kawasan museum ditangani Unit Pengelola Museum Kebaharian Jakarta.',
    en: 'The tower forms part of the Maritime Museum precinct. The Jakarta Maritime Museum Management Unit handles visitor services in the precinct.',
    source: 'https://ppid.jakarta.go.id/assets/home/ppidNew/struktur-organisasi/2022/Dinas_Kebudayaan.pdf#page=22',
  },
  'masjid-luar-batang': {
    id: 'Pengurus Masjid Jami Keramat Luar Batang mengurus kegiatan ibadah dan menerima peziarah di kawasan masjid.',
    en: 'The Masjid Jami Keramat Luar Batang committee looks after worship and receives pilgrims at the mosque.',
    source: 'https://islamic-center.or.id/pemerintah-yaman-dan-jokowi-punya-cerita-di-masjid-luar-batang/',
  },
  'rumah-si-pitung': {
    id: 'Layanan di Rumah Si Pitung ditangani satuan pelaksana situs. Rumah ini berada dalam lingkup Unit Pengelola Museum Kebaharian Jakarta.',
    en: 'The Si Pitung House site team handles visitor services. The house falls within the Jakarta Maritime Museum Management Unit’s remit.',
    source: culturePlan + '#page=44',
  },
  'masjid-al-alam-marunda': {
    id: 'Pengurus Masjid Al-Alam Marunda menangani kegiatan di masjid. Ikuti arahan mereka untuk kunjungan di luar waktu ibadah.',
    en: 'The Al-Alam Marunda Mosque committee handles activities at the mosque. Follow its directions for visits outside prayer times.',
    source: marunda,
  },
  'vihara-dharma-bhakti': {
    id: 'Pengurus Vihara Dharma Bhakti menangani kegiatan ibadah di Jin De Yuan. Tanyakan kepada petugas sebelum memasuki ruang altar.',
    en: 'The Dharma Bhakti Temple committee looks after worship at Jin De Yuan. Ask staff before entering altar areas.',
    source: 'https://enjoy.jakarta.go.id/article/vihara-dharma-bhakti-menelusuri-jejak-pecinan-jakarta-sejak-1650',
  },
  'vihara-toasebio': {
    id: 'Kegiatan ibadah ditangani pengurus Vihara Dharma Jaya Toasebio.',
    en: 'Worship is overseen by the Vihara Dharma Jaya Toasebio committee.',
    source: 'https://lifestyle.sindonews.com/read/1678051/166/rayakan-imlek-ratusan-umat-berdatangan-di-kelenteng-toasebio-sejak-pagi-1771315358',
  },
  'gereja-santa-maria-de-fatima': {
    id: 'Gereja ini melayani Paroki Toasebio dalam Keuskupan Agung Jakarta, yang menerbitkan informasi ibadah dan kontak paroki.',
    en: 'This church serves Toasebio Parish in the Archdiocese of Jakarta, which publishes service and parish contact information.',
    source: 'https://www.kaj.or.id/paroki/dekenat-jakarta-barat-i/paroki-toasebio-st-maria-de-fatima',
  },
  'candra-naya': {
    id: 'PT Modernland Realty Tbk menanggung perawatan bangunan dan tenaga pemeliharaan di Candra Naya.',
    en: 'PT Modernland Realty Tbk funds building maintenance and caretaking at Candra Naya.',
    source: 'https://rri.co.id/features/1913902/candra-naya-sunyi-yang-merawat-ingatan-jakarta',
  },
  'museum-macan': {
    id: 'Kegiatan museum dikelola Yayasan Museum MACAN, yang menyelenggarakan pameran dan program pengunjung.',
    en: 'Yayasan Museum MACAN manages museum activities, including exhibitions and visitor programmes.',
    source: 'https://assets.museummacan.org/2024/11/06/jd%20-%20shop%20keeper%20of%20pt%20galleri%20museum%20macan.pdf#page=1',
  },
  'museum-tekstil': {
    id: 'Museum Tekstil berada di bawah Dinas Kebudayaan Provinsi DKI Jakarta.',
    en: 'The Textile Museum falls under Jakarta’s provincial Culture Department.',
    source: culturePlan,
  },
  'museum-prasasti': {
    id: 'Museum Taman Prasasti berada di bawah Dinas Kebudayaan Provinsi DKI Jakarta.',
    en: 'Taman Prasasti Museum falls under Jakarta’s provincial Culture Department.',
    source: culturePlan,
  },
  'museum-nasional': {
    id: 'Museum Nasional berada dalam jaringan museum yang dikelola Indonesian Heritage Agency.',
    en: 'The National Museum is part of the museum network managed by the Indonesian Heritage Agency.',
    source: heritagePortfolio,
  },
  monas: {
    id: 'Unit Pengelola Kawasan Monumen Nasional menangani pengelolaan kawasan Monas.',
    en: 'The National Monument Area Management Unit manages the Monas precinct.',
    source: 'https://jdih.jakarta.go.id/dokumenPeraturanDirectory/0031/2016PERGUB0031329.pdf',
  },
  'masjid-istiqlal': {
    id: 'Badan Pengelola Masjid Istiqlal menangani pengelolaan masjid nasional ini.',
    en: 'The Istiqlal Mosque Management Board manages the national mosque.',
    source: 'https://peraturan.bpk.go.id/Download/113533/Perpres%20Nomor%2064%20Tahun%202019.pdf',
  },
  'katedral-jakarta': {
    id: 'Paroki Katedral Jakarta, bagian dari Keuskupan Agung Jakarta, menyediakan jadwal ibadah dan informasi kunjungan.',
    en: 'Jakarta Cathedral Parish, part of the Archdiocese of Jakarta, provides service and visitor information.',
    source: 'https://katedraljakarta.or.id/paroki',
  },
  'lapangan-banteng': {
    id: 'Pemerintah Provinsi DKI Jakarta mengoordinasikan pengelolaan kawasan Taman Lapangan Banteng melalui dinas dan perangkat wilayah.',
    en: 'The Jakarta provincial government coordinates management of Lapangan Banteng through its departments and local authorities.',
    source: 'https://jdih.jakarta.go.id/dokumenPeraturanDirectory/0031/2019INGUB003126.pdf',
  },
  'galeri-nasional': {
    id: 'Galeri Nasional Indonesia berada dalam jaringan Indonesian Heritage Agency.',
    en: 'The National Gallery of Indonesia is part of the Indonesian Heritage Agency network.',
    source: heritagePortfolio,
  },
  'gedung-kesenian-jakarta': {
    id: 'Unit Pengelola Gedung Pertunjukan Seni Budaya DKI Jakarta menangani penggunaan gedung pertunjukan.',
    en: 'Jakarta’s Arts and Culture Performance Venues Management Unit handles use of the theatre.',
    source: 'https://dinaskebudayaan.jakarta.go.id/si-gaya/content/uploads/data-infodownload/PROSEDUR_PENGGUNAAN_GEDUNG_PERTUNJUKAN_SENI_BUDAYA_UP_GPSB_Tahun_20244.pdf',
  },
  'pasar-baru': {
    id: 'Asosiasi Pertokoan Pasar Baru mewakili pengelola pertokoan. Pemerintah Kota Jakarta Pusat bekerja dengan unsur wilayah untuk urusan ruang publik.',
    en: 'The Pasar Baru shopkeepers’ association represents the shopping precinct. Central Jakarta’s city government works with neighbourhood authorities on public-space matters.',
    source: 'https://m.beritajakarta.id/read/152339/wali-kota-jakpus-serap-aspirasi-warga-pasar-baru',
  },
  'gedung-filatelie': {
    id: 'Gedung Filateli milik PT Pos Indonesia. Kegiatan pengunjung di ruang kreatif diselenggarakan melalui program Pos Bloc.',
    en: 'PT Pos Indonesia owns the Filateli building. Visitor events in its creative spaces are organised through the Pos Bloc programme.',
    source: 'https://wantimpres.go.id/id/2021/10/putri-kus-wisnu-wardani-anggota-dewan-pertimbangan-presiden-bersama-dengan-menteri-bumn-menghadiri-dan-melakukan-peresmian-area-pos-bloc-di-lingkungan-gedung-pos-ibukota-jakarta/',
  },
  'dunia-fantasi': {
    id: 'Ancol Taman Impian mengoperasikan Dunia Fantasi dan menerbitkan informasi tiket wahana.',
    en: 'Ancol Taman Impian operates Dunia Fantasi and publishes ride admission information.',
    source: ancol,
  },
  'seaworld-ancol': {
    id: 'Sea World merupakan atraksi Ancol Taman Impian. Operator menyediakan jadwal dan tiket akuarium.',
    en: 'Sea World is an Ancol Taman Impian attraction. The operator provides aquarium hours and admission.',
    source: ancol,
  },
  'museum-joang-45': {
    id: 'Museum Joang 45 berada di bawah Dinas Kebudayaan Provinsi DKI Jakarta.',
    en: 'Joang 45 Museum falls under Jakarta’s provincial Culture Department.',
    source: culturePlan,
  },
  'museum-perumusan-naskah-proklamasi': {
    id: 'Indonesian Heritage Agency menaungi Museum Perumusan Naskah Proklamasi.',
    en: 'The Indonesian Heritage Agency oversees the Proclamation Text Formulation Museum.',
    source: 'https://iha.kemenbud.go.id/portfolio/museum-perumusan-naskah-proklamasi/',
  },
  'taman-menteng': {
    id: 'Suku Dinas Pertamanan dan Hutan Kota Jakarta Pusat menangani pemeliharaan ruang terbuka hijau di Kecamatan Menteng.',
    en: 'Central Jakarta’s Parks and Urban Forest Office maintains public green space in Menteng district.',
    source: 'https://www.jakarta.go.id/padat-karya',
  },
  'taman-suropati': {
    id: 'Kelurahan Menteng mengoordinasikan penataan kawasan Taman Suropati bersama petugas pertamanan, jalan dan instansi wilayah lain.',
    en: 'Menteng’s local administration coordinates work around Suropati Park with parks, roads and other local agencies.',
    source: 'https://pusat.jakarta.go.id/berita/general/perekonomian-dan-pembangunan/taman-suropati-jadi-lokasi-penataan-wilayah-kelurahan-menteng',
  },
  'museum-sumpah-pemuda': {
    id: 'Museum Sumpah Pemuda termasuk dalam jaringan museum Indonesian Heritage Agency.',
    en: 'The Youth Pledge Museum belongs to the Indonesian Heritage Agency museum network.',
    source: heritagePortfolio,
  },
  'taman-ismail-marzuki': {
    id: 'Unit Pengelola Pusat Kesenian Jakarta Taman Ismail Marzuki berada di bawah Dinas Kebudayaan DKI Jakarta.',
    en: 'The Taman Ismail Marzuki arts centre management unit falls under Jakarta’s Culture Department.',
    source: 'https://jdih.jakarta.go.id/dokumen/detail/13586/keputusan-gubernur-nomor-415-tahun-2023-tentang-penetapan-unit-pengelola-pusat-kesenian-jakarta-taman-ismail-marzuki-sebagai-badan-layanan-umum-daerah',
  },
  'perpustakaan-nasional': {
    id: 'Perpustakaan Nasional Republik Indonesia menjalankan layanan pembaca dan koleksi di gedung Merdeka Selatan.',
    en: 'The National Library of the Republic of Indonesia runs reader and collection services at the Merdeka Selatan building.',
    source: 'https://www.perpusnas.go.id/',
  },
};

export function managementFor(slug: string, locale: Locale) {
  const entry = management[slug];
  return entry && { description: entry[locale], source: entry.source };
}
