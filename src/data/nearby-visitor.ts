import type { Locale } from './site';
import profiles from './nearby-visitor.json';

const lodging: Record<string, Record<Locale, string>> = {
  'kota-tua': {
    id: 'Pilih penginapan yang bisa dicapai dengan berjalan kaki dari Stasiun Jakarta Kota untuk memulai tur alun-alun dan museum pada pagi hari. Periksa akses kendaraan di luar jalan pejalan kaki jika membawa koper.',
    en: 'Stay within walking distance of Jakarta Kota Station for a morning start at the square and museums. If travelling with luggage, check vehicle access outside the pedestrian streets.',
  },
  glodok: {
    id: 'Menginap dekat Jalan Pancoran atau koridor Gajah Mada memudahkan kunjungan pagi ke pasar dan kelenteng. Pilih penginapan di jalan yang mudah dijangkau kendaraan jika tiba malam.',
    en: 'Staying near Jalan Pancoran or the Gajah Mada corridor makes an early market and temple walk easy. Choose accommodation on a street with vehicle access if arriving after dark.',
  },
  pesisir: {
    id: 'Untuk kunjungan pelabuhan pada pagi hari, gunakan penginapan di Kota Tua atau Penjaringan. Untuk Marunda, utamakan akses kendaraan dari penginapan dan atur perjalanan pulang sejak awal.',
    en: 'For a morning harbour visit, consider a stay in Kota Tua or Penjaringan. For Marunda, prioritise a hotel with easy vehicle pickup and plan the return leg ahead.',
  },
  pusat: {
    id: 'Pilih Gambir atau Menteng untuk menggabungkan museum, taman dan tempat pertunjukan di Jakarta Pusat. Jika ada acara malam, pertimbangkan jarak berjalan kaki dari pintu keluar gedung ke penginapan.',
    en: 'Base yourself in Gambir or Menteng to combine Central Jakarta’s museums, parks and performance venues. For an evening event, consider the walk from the venue exit to your accommodation.',
  },
  barat: {
    id: 'Kebon Jeruk atau Slipi dapat menjadi titik berangkat untuk kunjungan museum di Jakarta Barat. Pilih penginapan dengan lokasi jemput yang mudah jika perlu menyeberangi koridor K.S. Tubun atau Jalan Panjang.',
    en: 'Kebon Jeruk or Slipi can work as a base for museums in West Jakarta. Choose a straightforward pickup point if your route involves K.S. Tubun or Jalan Panjang.',
  },
  ancol: {
    id: 'Untuk dua atraksi pada hari berbeda, pilih penginapan di Ancol atau Pademangan. Cek aturan keluar-masuk kawasan dan waktu tempuh ke gerbang atraksi yang tercantum di tiket.',
    en: 'For two attractions on separate days, consider staying in Ancol or Pademangan. Check resort re-entry rules and travel time to the attraction gate shown on your ticket.',
  },
};

export function visitorProfile(key: string, area: string, locale: Locale) {
  const profile = profiles[key as keyof typeof profiles];
  if (!profile) return undefined;

  return {
    ...profile[locale],
    duration: profile.duration,
    lodging: lodging[area][locale],
    source: 'source' in profile ? profile.source : undefined,
    feeSource: 'feeSource' in profile ? profile.feeSource : undefined,
  };
}
