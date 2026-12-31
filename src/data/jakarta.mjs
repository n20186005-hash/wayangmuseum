// All copy and paths are editorial constants. Transfers are planning allowances.
export function jakarta(locale) {
  const t = (id, en) => locale === 'id' ? id : en;
  const home = locale === 'id' ? '/' : '/en/';
  const routes = [
    {
      name: t('Budaya', 'Culture'), area: 'Kota Tua', color:'#903d24',
      plan:t('3–4 jam · Mulai pagi di alun-alun. Ikuti jejak satu tokoh wayang, lalu lihat kota yang menjadi panggungnya.', '3–4 hours · Start in the square in the morning. Follow one puppet character, then look at the city that shaped its audience.'),
      stops:[
        ['Taman Fatahillah','museum-wayang-dan-taman-fatahillah/',t('Dari Stasiun Jakarta Kota jalan 10–20 menit. Sisihkan 20 menit untuk membaca fasad balai kota dari tengah lapangan. Gratis.', 'Walk 10–20 min from Jakarta Kota station. Give the square 20 min to study the old town hall façade from across the paving. Free.')],
        ['Museum Wayang','',t('Jalan 2–5 menit ke sisi barat. Luangkan 60–90 menit membandingkan profil wayang kulit dan golek. Beli tiket museum sendiri.', 'Walk 2–5 min to the west side. Spend 60–90 min comparing the profiles of leather shadow puppets and wooden rod puppets. Buy a museum ticket.')],
        ['Museum Sejarah Jakarta','museum-wayang-dan-museum-sejarah-jakarta/',t('Jalan 5–10 menit ke sisi selatan menjelang siang. Sisihkan 45–60 menit untuk sejarah Batavia. Tiket terpisah.', 'Walk 5–10 min to the south side before lunch. Allow 45–60 min for the history of Batavia. Separate admission.')]
      ],
      tip:t('Cek jadwal kedua museum sebelum memilih hari, terutama Senin. Jika antrean panjang, makan siang di sekitar lapangan setelah museum kedua.', 'Check both museum calendars before choosing a day, especially Monday. If queues build, save lunch on the square until after the second museum.'),
      source:home+'harga-tiket-museum-wayang/', label:t('Tiket Museum Wayang','Wayang Museum tickets')
    },
    {
      name:t('Ekologi kota','Urban ecology'), area:'Menteng', color:'#12604a',
      plan:t('2–3½ jam · Untuk pengamat burung pemula. Mulai pagi di ruang terbuka, lalu bandingkan naungan pohon dan tepi air.', '2–3½ hours · A morning for new birdwatchers. Compare open ground, tree cover and a pond edge before the heat builds.'),
      stops:[
        ['Taman Menteng','taman-menteng/',t('Dari Kota Tua naik taksi 30–60 menit. Mulai di dekat rumah kaca, amati burung di lapangan selama 25–35 menit. Gratis.', 'Allow 30–60 min by taxi from Kota Tua. Begin near the glasshouses and watch the open lawns for 25–35 min. Free.')],
        ['Taman Suropati','taman-suropati/',t('Jalan 15–25 menit ke tenggara lewat penyeberangan resmi. Duduk 25–35 menit di bawah tajuk pohon, dengarkan suara burung. Gratis.', 'Walk southeast for 15–25 min using marked crossings. Spend 25–35 min listening for birds beneath the canopy. Free.')],
        ['Taman Situ Lembang',null,t('Jalan 10–20 menit ke timur laut. Luangkan 30–40 menit menjelang siang di tepi danau tanpa memberi makan satwa. Gratis.', 'Walk northeast for 10–20 min. Allow 30–40 min by the pond in late morning and leave wildlife to forage. Free.')]
      ],
      tip:t('Tidak perlu memesan untuk jalan sendiri. Jika hujan deras, hentikan putaran danau dan cari tempat berteduh di dalam bangunan.', 'No booking needed for independent walks. In heavy rain, skip the pond circuit and take shelter indoors.'),
      source:'https://moladin.com/news/rekomendasi-taman-kota-jakarta/',label:t('Pilihan taman kota','City park guide')
    },
    {
      name:t('Pesisir','Coast'),area:'Ancol',color:'#005d88',
      plan:t('4–6 jam · Untuk pejalan sore. Ancol berada di timur laut Kota Tua. Masuk lewat gerbang wisata berbayar dan ikuti pantai ke timur.', '4–6 hours · An afternoon walk northeast of Kota Tua. Enter the paid Ancol recreation area and follow the public waterfront east.'),
      stops:[
        ['Pantai Festival',null,t('Taksi dari Kota Tua ke area Festival 25–60 menit termasuk gerbang. Mulai selepas makan siang dengan 30–45 menit di tepi laut. Siapkan tiket Ancol.', 'Allow 25–60 min by taxi from Kota Tua including the gate. Start after lunch with 30–45 min by the sea. Have your Ancol ticket ready.')],
        ['Pantai Indah',null,t('Jalan 20–40 menit lewat jalur umum sesuai papan arah. Istirahat 30–45 menit sambil mencari sudut foto menghadap teluk. Termasuk tiket kawasan.', 'Follow public path signs on foot for 20–40 min. Take 30–45 min for a break and a view across the bay. Covered by park entry.')],
        ['Pantai Lagoon',null,t('Sisihkan 30–60 menit untuk menuju timur lewat jalur pengunjung atau bus Wara Wiri bila beroperasi. Nikmati cahaya sore 30–45 menit. Termasuk tiket kawasan.', 'Allow 30–60 min east via visitor paths or the Wara Wiri shuttle when running. Stay 30–45 min for late light. Covered by park entry.')]
      ],
      tip:t('Cek tiket orang dan kendaraan sebelum berangkat. Jika ada penutupan acara, akhiri di Indah. Sisakan 30–60 menit kembali ke Kota Tua dengan taksi.', 'Check individual and vehicle admission before leaving. End at Indah if an event blocks access. Keep 30–60 min for a taxi back to Kota Tua.'),
      source:'https://enjoy.jakarta.go.id/article/ancol-jakarta',label:t('Pantai dan akses Ancol','Ancol beaches and access')
    },
    {
      name:t('Keluarga','Family'),area:'Ancol',color:'#703e86',
      plan:t('6–8 jam · Untuk anak yang suka satwa. Mulai saat buka dan sisipkan satu jam makan siang sebelum kunjungan terakhir.', '6–8 hours · For children keen on animals. Arrive at opening and keep an hour for lunch before the last visit.'),
      stops:[
        ['Sea World Ancol','seaworld-ancol/',t('Taksi dari Kota Tua 30–60 menit termasuk gerbang. Sisihkan 90–120 menit untuk akuarium dan terowongan. Perlu tiket Sea World.', 'Allow 30–60 min by taxi from Kota Tua including entry. Spend 90–120 min at the tanks and underwater tunnel. Sea World admission required.')],
        ['Jakarta Bird Land',null,t('Jalan 10–20 menit mengikuti petunjuk antarpintu menjelang siang. Amati bentuk paruh selama 45–60 menit. Perlu tiket Bird Land.', 'Walk 10–20 min between entrances following signs in late morning. Compare beak shapes for 45–60 min. Bird Land admission required.')],
        ['Samudra Ancol',null,t('Setelah makan siang, jalan 5–15 menit ke gerbang Samudra. Pilih satu kegiatan sesuai jadwal, 60–90 menit. Perlu tiket Samudra.', 'After lunch walk 5–15 min to the Samudra gate. Pick one activity from the timetable and allow 60–90 min. Samudra admission required.')]
      ],
      tip:t('Bandingkan paket dengan tiket satuan sebelum membeli. Periksa apakah gerbang Ancol termasuk. Bila anak cepat lelah, cukup pesan akuarium.', 'Compare bundles with single tickets and check whether Ancol gate entry is included. For a child who tires easily, book only the aquarium.'),
      source:'https://www.ancol.com/',label:t('Tiket dan jadwal Ancol','Ancol tickets and times')
    },
    {
      name:t('Kampung','Village'),area:'Setu Babakan',color:'#805500',
      plan:t('5–7 jam pulang pergi · Sehari santai di kampung budaya Betawi di selatan Jakarta. Berangkat pagi dari Kota Tua.', '5–7 hours round trip · Spend a slow day in South Jakarta’s Betawi cultural village. Leave Kota Tua early.'),
      stops:[
        ['Museum Betawi',null,t('Naik KRL tujuan Bogor dari Jakarta Kota ke Universitas Pancasila, lanjut ojek atau taksi. Sediakan 75–120 menit termasuk menunggu. Masuk museum biasanya gratis, luangkan 45–60 menit pagi hari untuk koleksi rumah tangga.', 'Take a Bogor-bound commuter train from Jakarta Kota to Universitas Pancasila, then a motorcycle taxi or car. Allow 75–120 min including waits. Museum entry is usually free. Spend 45–60 min with household objects in the morning.')],
        ['Amfiteater Setu Babakan',null,t('Jalan 5–10 menit ke sisi danau menjelang siang. Lihat panggung dari area umum selama 15–25 menit tanpa tiket pertunjukan. Acara khusus bisa membatasi akses.', 'Walk 5–10 min towards the lake before noon. View the stage from public space for 15–25 min without a show ticket. Special events may restrict access.')],
        ['Danau Setu Babakan',null,t('Jalan 5–15 menit ke jalur tepi danau yang terbuka. Sisihkan 45–75 menit untuk jalan santai dan makan siang. Jalur umum gratis, jajanan dan perahu berbayar.', 'Walk 5–15 min to an open lakeside path. Allow 45–75 min for a stroll and lunch. Public paths are free. Snacks and boat rides cost extra.')]
      ],
      tip:t('Pastikan museum buka dan cek agenda sebelum datang khusus untuk pentas. Kembali lewat stasiun yang sama, sisakan 75–120 menit. Minta izin sebelum memotret warga.', 'Confirm opening and check the programme before travelling for a performance. Allow 75–120 min back via the same station. Ask before photographing residents.'),
      source:'https://www.indonesia.travel/id/id/destination/java/jakarta/museum-betawi',label:t('Panduan Museum Betawi','Betawi Museum guide')
    }
  ];
  const faq = [
    [t('Hanya punya setengah hari?', 'Only half a day?'), t('Pilih Kota Tua jika sudah di museum. Untuk pagi tanpa tiket masuk, pilih Menteng.', 'Stay in Kota Tua if you are already at the museum. For a morning without entry fees, choose Menteng.')],
    [t('Bisa tanpa mobil pribadi?', 'Can I go without a car?'), t('Bisa. Turun di Jakarta Kota untuk alun-alun. Untuk Setu Babakan, anggarkan ongkos dari stasiun ke kampung dan kembali.', 'Yes. Get off at Jakarta Kota for the square. For Setu Babakan budget for a ride both ways between the station and village.')],
    [t('Apakah tiket pantai berlaku di akuarium?', 'Does beach entry cover the aquarium?'), t('Tiket gerbang saja tidak cukup. Cari nama Sea World di daftar fasilitas paket.', 'Gate entry alone is insufficient. Look for Sea World by name in the package inclusions.')],
    [t('Kapan sebaiknya mengganti rute?', 'When should I change plans?'), t('Saat prakiraan menunjukkan petir, tukar pesisir dengan museum yang buka. Jika langit cerah, dahulukan taman pagi hari.', 'If thunderstorms are forecast, swap the coast for an open museum. On clear days visit the parks early.')]
  ];
  return { t, home, routes, faq };
}
