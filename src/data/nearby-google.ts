import type { Locale } from './site';

const placeIds: Record<string, string> = {
  'jembatan-kota-intan': 'ChIJkaCfYPkdai4RIb9mxtIC4us',
  'rumah-si-pitung': 'ChIJzeA-IlYgai4RjYeaGXRB-dM',
  'vihara-dharma-bhakti': 'ChIJ5ylWYwb2aS4RtfK4a4Nh69g',
  'vihara-toasebio': 'ChIJMwcCdwb2aS4RNGceOBg54ZE',
  'dunia-fantasi': 'ChIJVwxCgBoeai4R4zIiPSWTWyc',
  'museum-joang-45': 'ChIJ8QYl5Dn0aS4R3bklPdjUR1s',
  'museum-sumpah-pemuda': 'ChIJKa5-SUj0aS4RZTyvePINiW8',
  'taman-suropati': 'ChIJ-S4F5Bb0aS4RgVq6v81ZM4s',
  'taman-ismail-marzuki': 'ChIJSzmK1T70aS4RCTmBbScM61I',
};

const centralJakartaMaps = 'https://www.google.com/maps/search/Visit%20Istiqlal%20Mosque%20%26%20Jakarta%20Cathedral%20%28central%29%2C%20Jakarta%20%E2%86%92%20Thousand%20Islands%20%28Kepulauan%20Seribu%29';
const museumSummary = 'https://www.google.com/travel/hotels/entity/CgoI-_2H7-fT4fUkEAE';
const mentengSummary = 'https://www.google.com/travel/hotels/entity/CgsIgfPt5MSSpLy1ARAB?ap=aAE&gl=id&hl=id&q=hotel+terdekat';

interface GoogleReviewSnapshot {
  rating: number;
  count: number;
  source: string;
  channel: 'Google Maps' | 'Google Travel';
}

// Values shown by the linked Google summaries when consulted on 8 December 2026.
const checkedAt = new Date('2026-12-08T00:00:00Z');
const snapshots: Record<string, GoogleReviewSnapshot> = {
  'cafe-batavia': {
    rating: 4.5, count: 9581, channel: 'Google Maps',
    source: 'https://www.google.com/maps/search/Caf%C3%A9%2BBatavia%2BJakarta%2BIndonesia',
  },
  'lapangan-banteng': {
    rating: 4.7, count: 30854, channel: 'Google Travel',
    source: 'https://www.google.com/travel/hotels/entity/ChkI7fjjwOW8-_vAARoML2cvMWhiX2gyd2M1EAQ',
  },
  'katedral-jakarta': {
    rating: 4.8, count: 15485, channel: 'Google Maps', source: centralJakartaMaps,
  },
  'masjid-istiqlal': {
    rating: 4.8, count: 21478, channel: 'Google Maps', source: centralJakartaMaps,
  },
  monas: {
    rating: 4.6, count: 122729, channel: 'Google Travel',
    source: 'https://www.google.com/travel/hotels/entity/ChoI5r7TqbrMkfbOARoNL2cvMTFieW10ZjkxMxAB?gsas=1',
  },
  'museum-nasional': {
    rating: 4.7, count: 21109, channel: 'Google Travel', source: museumSummary,
  },
  'museum-macan': {
    rating: 4.5, count: 11903, channel: 'Google Travel', source: museumSummary,
  },
  'taman-suropati': {
    rating: 4.7, count: 22533, channel: 'Google Travel', source: mentengSummary,
  },
};

export function nearbyPlaceId(slug: string) {
  return placeIds[slug];
}

export function nearbyGoogleRating(slug: string) {
  const entry = snapshots[slug];
  if (!entry) return undefined;

  function format(locale: Locale) {
    const language = locale === 'id' ? 'id-ID' : 'en-GB';
    const rating = new Intl.NumberFormat(language, { minimumFractionDigits: 1 }).format(entry.rating);
    const count = new Intl.NumberFormat(language).format(entry.count);
    const date = new Intl.DateTimeFormat(language, {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
    }).format(checkedAt);
    return locale === 'id'
      ? `${rating} / 5 · ${count} ulasan · Diakses ${date}`
      : `${rating} / 5 · ${count} reviews · Checked ${date}`;
  }

  return { id: format('id'), en: format('en'), source: entry.source, channel: entry.channel };
}
