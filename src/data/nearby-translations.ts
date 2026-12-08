import type { TopicContent } from './topics';

const guides = [
  {
    key: 'museum-sejarah-jakarta',
    name: 'Jakarta History Museum',
    intro: 'Cross Fatahillah Square from the Wayang Museum to reach Jakarta History Museum, housed in the former Batavia town hall.',
    building: 'The old Stadhuis faces the square. Look at the civic building first, then tour exhibits on the city’s history from Sunda Kelapa and Batavia to modern Jakarta.',
    walk: 'Walk across the square and enter through the signed museum entrance. Set aside a separate admission and choose a floor or period to focus on if time is short.',
    question: 'Can I use my Wayang Museum ticket here?',
    answer: 'Plan for separate admission. See the visitor information on this page for standard time and ticket categories.',
  },
  {
    key: 'museum-seni-rupa-dan-keramik',
    name: 'Fine Arts and Ceramics Museum',
    intro: 'A short walk around Fatahillah Square connects the Wayang Museum to galleries of painting, sculpture and ceramics.',
    building: 'The former court building faces the square. Compare the proportions and materials of the ceramic vessels with objects from the puppet collections you have just seen.',
    walk: 'Follow the edge of the square toward Jalan Pos Kota, then head for the signed entrance. Allow for a separate museum ticket.',
    question: 'What can I see if I only have time for one collection?',
    answer: 'Prioritise the ceramics to compare forms, glazes and decoration across regions.',
  },
  {
    key: 'museum-bank-indonesia',
    name: 'Bank Indonesia Museum',
    intro: 'Visit the former De Javasche Bank for a look at the history of money and central banking in Indonesia.',
    building: 'The former bank sits on Jalan Pintu Besar Utara. Its banking halls make a useful contrast with the much smaller building occupied by the Wayang Museum.',
    walk: 'Walk south from Fatahillah Square toward Jakarta Kota Station, then use the signed entrance on Jalan Pintu Besar Utara. Check admission before choosing between this and the Mandiri museum.',
    question: 'Can I pair the two bank museums?',
    answer: 'Yes. They are close enough for one outing. Check each museum’s opening and entry arrangements separately.',
  },
  {
    key: 'museum-bank-mandiri',
    name: 'Bank Mandiri Museum',
    intro: 'The former Nederlandsche Handel-Maatschappij headquarters is a short walk from the Wayang Museum and near the Bank Indonesia Museum.',
    building: 'The former trading bank gives architectural context to Kota Tua’s commercial history. Inside, start with the banking hall to get a sense of how the building worked.',
    walk: 'Head south from the square toward Jakarta Kota Station. Look for the former NHM building near the station and check ticket arrangements at the museum itself.',
    question: 'Does Bank Indonesia Museum admission cover this museum?',
    answer: 'Plan for separate admission at each entrance and check the two opening schedules independently.',
  },
  {
    key: 'kawasan-kali-besar',
    name: 'Kali Besar Canal',
    intro: 'Walk west from the Wayang Museum to see the former commercial buildings and canal frontage of Kali Besar.',
    building: 'The waterway gives a clear line of sight along the heritage buildings. From the public banks you can look across the channel and spot Toko Merah and the Kota Intan drawbridge.',
    walk: 'Start at Fatahillah Square, walk west to the canal, and follow the public pavement. Use marked crossings if you change banks.',
    question: 'How much time should I allow?',
    answer: 'Allow a short walk from the square plus time to stop at the bridge and photograph the canal frontage.',
  },
  {
    key: 'stasiun-jakarta-kota',
    name: 'Jakarta Kota Station',
    intro: 'Jakarta Kota, also called Beos, is both the KRL gateway to Kota Tua and a landmark with Art Deco features.',
    building: 'The large station hall and entrance are worth a look before you leave the station precinct for the smaller streets of the old town.',
    walk: 'From the station follow signs for Kota Tua and cross to Jalan Pintu Besar Utara at a marked crossing. Continue to Fatahillah Square and the Wayang Museum on its western edge.',
    question: 'Where should I meet someone before exploring Kota Tua?',
    answer: 'Choose a named point outside the station gates and off the main pedestrian flow, then walk to Fatahillah Square together.',
  },
  {
    key: 'museum-bahari',
    name: 'Maritime Museum',
    intro: 'Roughly 1.5 km north of the Wayang Museum, former VOC warehouses by Sunda Kelapa house the Maritime Museum.',
    building: 'The warehouse complex recalls the spice trade and now displays maritime material. Compare its storage buildings with the nearby harbour’s working waterfront.',
    walk: 'Head north to Jalan Pasar Ikan on foot or by vehicle. Pair the museum with Syahbandar Tower and confirm access to the working harbour before adding it.',
    question: 'Is this the same stop as Sunda Kelapa Harbour?',
    answer: 'They are close, but the maritime exhibits and the working harbour have separate entrances. Use the pin for the place you intend to visit.',
  },
];

export const nearbyTranslations: Record<string, TopicContent> = Object.fromEntries(guides.map(guide => {
  const slug = 'museum-wayang-dan-' + guide.key;
  const title = 'Wayang Museum and ' + guide.name;
  return [slug, {
    slug, group: 'nearby', title, h1: title,
    description: guide.intro, lead: guide.intro, updated: '',
    sections: [
      { id: 'about', heading: guide.name, paragraphs: [guide.building] },
      { id: 'route', heading: 'How to pair the stops', paragraphs: [guide.walk] },
    ],
    faq: [{ q: guide.question, a: guide.answer }],
    related: ['museum-wayang-dan-taman-fatahillah', 'itinerary-sehari-di-kota-tua'],
  } satisfies TopicContent];
}));
