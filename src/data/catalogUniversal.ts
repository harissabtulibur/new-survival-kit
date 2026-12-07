import { WikiSpeciesMeta } from '../types/survival';
import { RawCatalogTuple } from './catalogQ1';

export type UniversalRawTuple = [
  string, // 0: id ('13201'...)
  number, // 1: categoryId (371..410)
  string, // 2: title
  string, // 3: summary
  'Pemula' | 'Menengah' | 'Mahir', // 4: difficulty
  'Rendah' | 'Sedang' | 'Tinggi', // 5: riskLevel
  string[], // 6: keywords
  string?, // 7: optional dataYear
  ('general' | 'specific' | 'list' | 'history' | 'location')?, // 8: optional articleKind
  string?, // 9: optional parentArticleId
  string?, // 10: optional conceptDefinition
  { label: string; value: string }[]? // 11: optional domainFacts
];

const RAW_UNIVERSAL: UniversalRawTuple[] = [
  // 371: Tokoh Dunia, Ilmuwan & Penemu
  ['13201', 371, 'Albert Einstein', 'Fisikawan teoretis kelahiran Jerman (1879–1955) yang merumuskan teori relativitas khusus dan umum serta menjelaskan efek fotolistrik (Nobel Fisika 1921).', 'Pemula', 'Rendah', ['albert einstein', 'relativitas', 'fisikawan', 'nobel'], '1879–1955', 'general'],
  ['13202', 371, 'Isaac Newton', 'Ilmuwan Inggris (1643–1727) penulis Philosophiæ Naturalis Principia Mathematica yang merumuskan tiga hukum gerak, gravitasi universal, optika, dan kalkulus.', 'Pemula', 'Rendah', ['isaac newton', 'gravitasi', 'hukum newton', 'kalkulus'], '1643–1727', 'general'],
  ['13203', 371, 'Marie Curie', 'Fisikawan dan kimiawan Polandia-Prancis (1867–1934), perintis riset radioaktivitas, penemu polonium dan radium, serta peraih dua Hadiah Nobel di dua bidang sains berbeda.', 'Pemula', 'Rendah', ['marie curie', 'radioaktivitas', 'radium', 'nobel'], '1867–1934', 'general'],
  ['13204', 371, 'Charles Darwin', 'Naturalis Inggris (1809–1882) penulis On the Origin of Species yang merumuskan teori evolusi biologis melalui seleksi alam.', 'Pemula', 'Rendah', ['charles darwin', 'evolusi', 'seleksi alam', 'biologi'], '1809–1882', 'general'],
  ['13205', 371, 'Nikola Tesla', 'Inovator dan insinyur elektro Serbia-Amerika (1856–1943) yang merancang sistem arus bolak-balik (AC), motor induksi, dan transformator tegangan tinggi.', 'Pemula', 'Rendah', ['nikola tesla', 'arus bolak-balik', 'ac', 'elektro'], '1856–1943', 'general'],
  ['13206', 371, 'Al-Khawarizmi', 'Matematikawan, astronom, dan ahli geografi abad ke-9 di Baitul Hikmah Baghdad yang kitabnya Al-Jabr melahirkan istilah aljabar dan memperkenalkan angka Hindu-Arab.', 'Pemula', 'Rendah', ['al-khawarizmi', 'aljabar', 'algoritma', 'matematika'], 'c. 780–850', 'general'],
  ['13207', 371, 'Ibnu Sina (Avicenna)', 'Polimatik dan dokter Persia abad ke-10–11 penulis Al-Qanun fi al-Tibb (Kanon Kedokteran) yang menjadi rujukan medis di dunia Islam dan Eropa selama berabad-abad.', 'Pemula', 'Rendah', ['ibnu sina', 'avicenna', 'kedokteran', 'filsafat'], '980–1037', 'general'],
  ['13208', 371, 'Ada Lovelace', 'Matematikawan Inggris abad ke-19 (1815–1852) yang menulis algoritma pertama yang dipublikasikan untuk mesin analitik Charles Babbage.', 'Pemula', 'Rendah', ['ada lovelace', 'pemrograman', 'komputer', 'algoritma'], '1815–1852', 'general'],
  ['13209', 371, 'Alan Turing', 'Matematikawan dan pelopor ilmu komputer Inggris (1912–1954) pencetus Mesin Turing, pemecah sandi Enigma pada Perang Dunia II, dan dasar kecerdasan buatan.', 'Pemula', 'Rendah', ['alan turing', 'ilmu komputer', 'enigma', 'mesin turing'], '1912–1954', 'general'],
  ['13210', 371, 'Galileo Galilei', 'Astronom, fisikawan, dan insinyur Italia (1564–1642) yang menyempurnakan teleskop astronomi, menemukan empat bulan Jupiter, dan mendukung model heliosentris.', 'Pemula', 'Rendah', ['galileo galilei', 'astronomi', 'teleskop', 'heliosentris'], '1564–1642', 'general'],

  // 372: Tokoh Nasional & Sejarah Indonesia
  ['13211', 372, 'Soekarno', 'Proklamator kemerdekaan dan Presiden pertama Republik Indonesia (1901–1970) yang merumuskan dasar negara Pancasila dan memprakarsai Konferensi Asia Afrika 1955.', 'Pemula', 'Rendah', ['soekarno', 'bung karno', 'proklamator', 'presiden indonesia'], '1901–1970', 'general'],
  ['13212', 372, 'Mohammad Hatta', 'Proklamator kemerdekaan, Wakil Presiden pertama RI (1902–1980), pemikir kedaulatan rakyat, serta Bapak Koperasi Indonesia.', 'Pemula', 'Rendah', ['mohammad hatta', 'bung hatta', 'koperasi', 'proklamator'], '1902–1980', 'general'],
  ['13213', 372, 'Ki Hajar Dewantara', 'Pelopor pendidikan nasional Indonesia (1889–1959), pendiri Perguruan Taman Siswa (1922), dan pencetus semboyan Tut Wuri Handayani.', 'Pemula', 'Rendah', ['ki hajar dewantara', 'taman siswa', 'pendidikan indonesia', 'tut wuri handayani'], '1889–1959', 'general'],
  ['13214', 372, 'R.A. Kartini', 'Tokoh emansipasi perempuan dan penulis surat-surat pemikiran kemajuan pendidikan bagi perempuan Jawa-Indonesia (1879–1904).', 'Pemula', 'Rendah', ['kartini', 'emansipasi', 'habis gelap terbitlah terang', 'pendidikan'], '1879–1904', 'general'],
  ['13215', 372, 'Jenderal Soedirman', 'Panglima Besar pertama Tentara Nasional Indonesia (1916–1950) yang memimpin perang gerilya mempertahankan kemerdekaan RI selama Agresi Militer Belanda II.', 'Pemula', 'Rendah', ['soedirman', 'tni', 'gerilya', 'pahlawan nasional'], '1916–1950', 'general'],
  ['13216', 372, 'Pangeran Diponegoro', 'Pemimpin Perang Jawa (1825–1830) melawan kolonialisme Hindia Belanda yang tercatat sebagai salah satu perlawanan terbesar abad ke-19 di Nusantara.', 'Pemula', 'Rendah', ['diponegoro', 'perang jawa', 'yogyakarta', 'pahlawan nasional'], '1785–1855', 'general'],
  ['13217', 372, 'Cut Nyak Dien', 'Pahlawan nasional perempuan dari Aceh (1848–1908) yang memimpin perlawanan rakyat Aceh terhadap ekspedisi militer kolonial Belanda.', 'Pemula', 'Rendah', ['cut nyak dien', 'aceh', 'pahlawan nasional'], '1848–1908', 'general'],
  ['13218', 372, 'B.J. Habibie', 'Insinyur dirgantara dan Presiden ketiga RI (1936–2019), penemu teori keretakan struktur pesawat (Faktor Habibie), dan perintis industri pesawat terbang N-250 Indonesia.', 'Pemula', 'Rendah', ['bj habibie', 'pesawat', 'dirgantara', 'presiden indonesia'], '1936–2019', 'general'],
  ['13219', 372, 'Tan Malaka', 'Pemikir pergerakan kemerdekaan Indonesia (1897–1949), penulis Madilog dan Naar de Republiek Indonesia (1925), serta pahlawan nasional RI.', 'Menengah', 'Rendah', ['tan malaka', 'madilog', 'pergerakan nasional'], '1897–1949', 'general'],
  ['13220', 372, 'Sutan Sjahrir', 'Perdana Menteri pertama Republik Indonesia (1909–1966) dan tokoh diplomasi kemerdekaan Indonesia di forum internasional.', 'Menengah', 'Rendah', ['sutan sjahrir', 'perdana menteri', 'diplomasi indonesia'], '1909–1966', 'general'],

  // 373: Negara, Ibu Kota & Geografi Dunia
  ['13221', 373, 'Indonesia', 'Negara kepulauan terbesar di dunia di Asia Tenggara dengan lebih dari 17.000 pulau, beribu kota di Jakarta, berpenduduk keempat terbesar di dunia, dan beriklim tropis khatulistiwa.', 'Pemula', 'Rendah', ['indonesia', 'negara kepulauan', 'asia tenggara', 'jakarta'], '2026', 'general'],
  ['13222', 373, 'Jepang', 'Negara kepulauan di Asia Timur yang terdiri atas Honshu, Hokkaido, Kyushu, dan Shikoku, beribu kota di Tokyo, terletak di Cincin Api Pasifik.', 'Pemula', 'Rendah', ['jepang', 'tokyo', 'asia timur', 'negara'], '2026', 'general'],
  ['13223', 450, 'Mesir', 'Negara lintas benua di Afrika Utara dan Semenanjung Sinai, beribu kota di Kairo, berpusat pada peradaban lembah Sungai Nil.', 'Pemula', 'Rendah', ['mesir', 'kairo', 'sungai nil', 'afrika utara'], '2026', 'general'],
  ['13224', 456, 'Samudra Pasifik', 'Samudra terluas dan terdalam di Bumi yang mencakup sekitar sepertiga luas permukaan planet dan mencakup Palung Mariana (sekitar 10.984 meter).', 'Pemula', 'Rendah', ['samudra pasifik', 'palung mariana', 'laut', 'geografi'], '2026', 'general'],
  ['13225', 454, 'Gunung Everest', 'Puncak tertinggi di dunia di Pegunungan Himalaya pada perbatasan Nepal dan Tiongkok (Tibet) dengan ketinggian sekitar 8.848,86 meter di atas permukaan laut.', 'Pemula', 'Rendah', ['gunung everest', 'himalaya', 'nepal', 'pegunungan'], '2020', 'general'],
  ['13226', 456, 'Sungai Nil', 'Salah satu sungai terpanjang di dunia (~6.650 km) di Afrika Timur Laut yang mengalir ke utara melalui Uganda, Sudan, dan Mesir menuju Laut Tengah.', 'Pemula', 'Rendah', ['sungai nil', 'mesir', 'sungai terpanjang', 'afrika'], '2026', 'general'],
  ['13227', 456, 'Sungai Amazon', 'Sungai dengan debit air terbesar di dunia di Amerika Selatan, mengalir melintasi Peru, Kolombia, dan Brasil melalui hutan hujan tropis Amazon.', 'Pemula', 'Rendah', ['sungai amazon', 'brasil', 'hutan amazon', 'sungai'], '2026', 'general'],
  ['13228', 456, 'Gurun Sahara', 'Gurun panas terluas di dunia (~9,2 juta km²) yang membentang melintasi Afrika Utara dari Samudra Atlantik hingga Laut Merah.', 'Pemula', 'Rendah', ['gurun sahara', 'afrika', 'gurun', 'geografi'], '2026', 'general'],
  ['13229', 373, 'Tiongkok', 'Negara di Asia Timur beribu kota di Beijing dengan sejarah peradaban tertulis lebih dari tiga milenium dan topografi beragam dari Dataran Tinggi Tibet hingga Sungai Yangtze.', 'Pemula', 'Rendah', ['tiongkok', 'beijing', 'asia timur', 'negara'], '2026', 'general'],
  ['13230', 373, 'India', 'Negara di Asia Selatan beribu kota di New Delhi, berpenduduk terbanyak di dunia, dibatasi Pegunungan Himalaya di utara dan Samudra Hindia di selatan.', 'Pemula', 'Rendah', ['india', 'new delhi', 'asia selatan', 'negara'], '2026', 'general'],

  // 374: Provinsi, Kota & Bentang Alam Indonesia
  ['13231', 426, 'Kota Jakarta', 'Kota metropolitan terbesar sekaligus pusat ekonomi dan pemerintahan Indonesia di pesisir barat laut Pulau Jawa pada muara Sungai Ciliwung.', 'Pemula', 'Rendah', ['jakarta', 'kota indonesia', 'jawa'], '2026', 'general'],
  ['13232', 374, 'Pulau Jawa', 'Pulau terpadat di Indonesia dan dunia, memanjang di bagian selatan Nusantara dengan rangkaian gunung api aktif dan dataran aluvial subur.', 'Pemula', 'Rendah', ['pulau jawa', 'jawa', 'geografi indonesia'], '2026', 'general'],
  ['13233', 374, 'Pulau Sumatra', 'Pulau terbesar keenam di dunia di bagian barat Indonesia, dibelah Pegunungan Bukit Barisan dan memiliki Danau Toba serta hutan hujan tropis Leuser-Kerinci.', 'Pemula', 'Rendah', ['pulau sumatra', 'sumatra', 'bukit barisan'], '2026', 'general'],
  ['13234', 374, 'Pulau Kalimantan', 'Pulau terbesar ketiga di dunia yang terbagi antara Indonesia, Malaysia, dan Brunei, dialiri sungai-sungai raksasa seperti Kapuas, Barito, dan Mahakam.', 'Pemula', 'Rendah', ['kalimantan', 'borneo', 'sungai kapuas'], '2026', 'general'],
  ['13235', 374, 'Pulau Sulawesi', 'Pulau unik berbentuk huruf K di kawasan Wallacea yang dikenal dengan keanekaragaman fauna endemik, danau tektonik purba (Matano, Poso), serta pegunungan karst.', 'Pemula', 'Rendah', ['sulawesi', 'wallacea', 'danau poso'], '2026', 'general'],
  ['13236', 374, 'Pulau Papua', 'Pulau terbesar kedua di dunia di ujung timur Nusantara yang memiliki keanekaragaman hayati luar biasa serta puncak bersalju Pegunungan Jayawijaya (Puncak Jaya).', 'Pemula', 'Rendah', ['papua', 'jayawijaya', 'puncak jaya'], '2026', 'general'],
  ['13237', 457, 'Danau Toba', 'Danau vulkanik-tektonik terbesar di Indonesia dan kaldera supervulkan terbesar di dunia (~100 x 30 km) di Sumatra Utara dengan Pulau Samosir di tengahnya.', 'Pemula', 'Rendah', ['danau toba', 'samosir', 'kaldera', 'sumatra utara'], '2026', 'general'],
  ['13238', 455, 'Gunung Tambora', 'Gunung api stratovolcano di Pulau Sumbawa, NTB, yang letusan dahsyatnya pada April 1815 (VEI 7) memicu "Tahun Tanpa Musim Panas" secara global pada 1816.', 'Menengah', 'Sedang', ['gunung tambora', 'sumbawa', 'letusan 1815', 'gunung berapi'], '1815', 'general'],
  ['13239', 455, 'Gunung Krakatau', 'Kompleks gunung api kaldera di Selat Sunda antara Jawa dan Sumatra yang meletus dahsyat pada 26–27 Agustus 1883 dan melahirkan Anak Krakatau pada 1927.', 'Pemula', 'Sedang', ['krakatau', 'selat sunda', 'letusan 1883', 'gunung berapi'], '1883', 'general'],
  ['13240', 457, 'Sungai Kapuas', 'Sungai terpanjang di Indonesia (~1.143 km) yang mengalir dari Pegunungan Muller di Kalimantan Barat menuju Laut Cina Selatan.', 'Pemula', 'Rendah', ['sungai kapuas', 'kalimantan barat', 'sungai terpanjang'], '2026', 'general'],

  // 375: Sejarah Dunia & Peradaban Kuno
  ['13241', 375, 'Peradaban Mesopotamia', 'Kawasan di antara Sungai Tigris dan Eufrat (Irak modern) yang dianggap tempat lahir tulisan paku (kuneiform), hukum tertulis Hammurabi, dan kota-kota pertama Sumeria.', 'Pemula', 'Rendah', ['mesopotamia', 'sumeria', 'tigris eufrat', 'peradaban kuno'], 'c. 3500–539 SM', 'general'],
  ['13242', 375, 'Peradaban Mesir Kuno', 'Peradaban di sepanjang Sungai Nil selama lebih dari tiga milenium yang menghasilkan piramida, tulisan hieroglif, kalender matahari, dan teknik irigasi kuno.', 'Pemula', 'Rendah', ['mesir kuno', 'firaun', 'hieroglif', 'piramida'], 'c. 3100–30 SM', 'general'],
  ['13243', 375, 'Yunani Kuno', 'Peradaban Mediterania yang meletakkan dasar demokrasi Athena, filsafat Socrates-Plato-Aristoteles, matematika Euklides, dan Olimpiade kuno.', 'Pemula', 'Rendah', ['yunani kuno', 'athena', 'demokrasi', 'filsafat'], 'c. 800–146 SM', 'general'],
  ['13244', 375, 'Kekaisaran Romawi', 'Negara kuno berpusat di Roma yang menyatukan Mediterania dan Eropa Barat serta mewariskan hukum sipil, teknik akuaduk, beton Romawi, dan aksara Latin.', 'Pemula', 'Rendah', ['romawi', 'roma', 'hukum romawi', 'kekaisaran'], '27 SM–476 M', 'general'],
  ['13245', 375, 'Renaisans Eropa', 'Gerakan kebangkitan ilmu pengetahuan, seni, humanisme, dan penemuan mesin cetak Gutenberg di Eropa abad ke-14 hingga ke-17.', 'Pemula', 'Rendah', ['renaisans', 'eropa', 'humanisme', 'seni'], 'Abad 14–17', 'general'],
  ['13246', 375, 'Revolusi Industri', 'Transformasi teknologi abad ke-18 hingga ke-19 dari tenaga manusia-hewan menuju mesin uap, manufaktur pabrik, lokomotif rel, dan listrik.', 'Pemula', 'Rendah', ['revolusi industri', 'mesin uap', 'james watt', 'sejarah'], 'c. 1760–1840', 'general'],
  ['13247', 375, 'Perang Dunia I', 'Konflik global 1914–1918 di Eropa dan kawasan jajahan antara Blok Sekutu dan Blok Sentral yang meruntuhkan empat kekaisaran besar.', 'Menengah', 'Rendah', ['perang dunia 1', '1914', 'sejarah dunia'], '1914–1918', 'general'],
  ['13248', 375, 'Perang Dunia II', 'Konflik bersenjata terbesar dalam sejarah manusia (1939–1945) yang mengakhiri fasisme di Eropa serta kekalahan Jepang di Pasifik, disusul lahirnya PBB.', 'Menengah', 'Rendah', ['perang dunia 2', '1945', 'pbb', 'sejarah dunia'], '1939–1945', 'general'],
  ['13249', 375, 'Jalur Sutra (Silk Road)', 'Jaringan rute perdagangan darat dan maritim kuno yang menghubungkan Tiongkok, Asia Tengah, India, Timur Tengah, dan Mediterania dalam pertukaran barang serta ilmu pengetahuan.', 'Pemula', 'Rendah', ['jalur sutra', 'perdagangan kuno', 'sejarah dunia'], 'Abad 2 SM–15 M', 'general'],
  ['13250', 375, 'Revolusi Hijau Pertanian Dunia', 'Gelombang inovasi agronomi pertengahan abad ke-20 berupa varietas unggul gandum dan padi, irigasi modern, serta pupuk yang mencegah kelaparan massal di Asia.', 'Menengah', 'Rendah', ['revolusi hijau', 'pertanian', 'norman borlaug', 'pangan'], '1950–1970', 'general'],

  // 376: Sejarah Indonesia & Kerajaan Nusantara
  ['13251', 376, 'Kerajaan Kutai Martadipura', 'Kerajaan Hindu tertua yang tercatat dalam sejarah Indonesia (abad ke-4–5 M) di tepi Sungai Mahakam Kalimantan Timur, dibuktikan tujuh prasasti Yupa berhuruf Pallawa.', 'Pemula', 'Rendah', ['kutai', 'yupa', 'mulawarman', 'kalimantan timur'], 'Abad ke-4 M', 'general'],
  ['13252', 376, 'Kerajaan Sriwijaya', 'Kemaharajaan maritim Buddha yang berpusat di Sumatra (Palembang) abad ke-7 hingga ke-13 M, menguasai jalur pelayaran Selat Malaka dan menjadi pusat studi Buddha Asia.', 'Pemula', 'Rendah', ['sriwijaya', 'palembang', 'maritim', 'kerajaan nusantara'], 'Abad 7–13 M', 'general'],
  ['13253', 376, 'Kerajaan Majapahit', 'Kerajaan besar berpusat di Jawa Timur (1293–sekitar 1527) yang mencapai puncak kejayaan pada masa Hayam Wuruk dan Mahapatih Gajah Mada.', 'Pemula', 'Rendah', ['majapahit', 'hayam wuruk', 'gajah mada', 'trowulan'], '1293–1527', 'general'],
  ['13254', 376, 'Kesultanan Samudra Pasai', 'Salah satu kerajaan Islam tertua di Nusantara (abad ke-13 M) di pesisir utara Aceh yang menjadi pelabuhan niaga penting di Selat Malaka.', 'Pemula', 'Rendah', ['samudra pasai', 'aceh', 'kesultanan islam', 'sejarah indonesia'], 'Abad 13–16 M', 'general'],
  ['13255', 376, 'Sumpah Pemuda 28 Oktober 1928', 'Ikrar bersejarah Kongres Pemuda II di Jakarta yang menegaskan satu tanah air, satu bangsa, dan menjunjung bahasa persatuan Bahasa Indonesia.', 'Pemula', 'Rendah', ['sumpah pemuda', '1928', 'bahasa indonesia', 'sejarah indonesia'], '1928', 'general'],
  ['13256', 376, 'Proklamasi Kemerdekaan Indonesia 17 Agustus 1945', 'Deklarasi kemerdekaan bangsa Indonesia yang dibacakan Soekarno didampingi Mohammad Hatta di Jalan Pegangsaan Timur No. 56 Jakarta.', 'Pemula', 'Rendah', ['proklamasi', '17 agustus 1945', 'kemerdekaan indonesia'], '1945', 'general'],
  ['13257', 376, 'Konferensi Asia Afrika Bandung 1955', 'Pertemuan bersejarah 29 negara merdeka Asia dan Afrika di Bandung (18–24 April 1955) yang melahirkan Dasasila Bandung dan cikal bakal Gerakan Non-Blok.', 'Pemula', 'Rendah', ['konferensi asia afrika', 'bandung', '1955', 'dasasila bandung'], '1955', 'general'],
  ['13258', 376, 'Deklarasi Djuanda 1957', 'Deklarasi 13 Desember 1957 yang menegaskan laut di antara dan di sekeliling pulau-pulau Indonesia merupakan satu kesatuan wilayah negara kepulauan (Wawasan Nusantara).', 'Menengah', 'Rendah', ['deklarasi djuanda', '1957', 'negara kepulauan', 'maritim'], '1957', 'general'],

  // 377: Arkeologi, Situs Bersejarah & Naskah Kuno
  ['13259', 377, 'Candi Borobudur', 'Monumen Buddha Mahayana terbesar di dunia dibangun Dinasti Syailendra pada abad ke-8–9 M di Magelang Jawa Tengah dengan 2.672 panel relief dan 504 arca Buddha.', 'Pemula', 'Rendah', ['borobudur', 'candi', 'magelang', 'unesco'], 'Abad ke-8–9 M', 'general'],
  ['13260', 377, 'Candi Prambanan', 'Kompleks candi Hindu terbesar di Indonesia dari abad ke-9 M di perbatasan Yogyakarta–Klaten yang didedikasikan untuk Trimurti (Siwa, Wisnu, Brahma).', 'Pemula', 'Rendah', ['prambanan', 'candi hindu', 'yogyakarta', 'unesco'], 'Abad ke-9 M', 'general'],
  ['13261', 377, 'Situs Manusia Purba Sangiran', 'Kubah geologi di Sragen dan Karanganyar Jawa Tengah tempat ditemukannya banyak fosil Homo erectus dan artefak paleolitik dari kala Pleistosen.', 'Menengah', 'Rendah', ['sangiran', 'homo erectus', 'fosil', 'arkeologi indonesia'], 'Pleistosen', 'general'],
  ['13262', 377, 'Gua Leang-Leang Maros', 'Kawasan karst Maros-Pangkep Sulawesi Selatan yang menyimpan lukisan cadas purba (cap tangan dan babi rusa) berusia lebih dari 40.000 tahun.', 'Menengah', 'Rendah', ['leang-leang', 'maros', 'lukisan gua', 'prasejarah'], '>40.000 BP', 'general'],
  ['13263', 377, 'Kompleks Piramida Giza', 'Situs makam kerajaan Mesir Kuno dekat Kairo meliputi Piramida Agung Khufu yang dibangun sekitar 2560 SM dan Sphinx Agung.', 'Pemula', 'Rendah', ['piramida giza', 'khufu', 'mesir kuno', 'arkeologi'], 'c. 2560 SM', 'general'],
  ['13264', 377, 'Machu Picchu', 'Situs kota batu peradaban Inka abad ke-15 di Pegunungan Andes Peru pada ketinggian sekitar 2.430 mdpl dengan teknik batu tanpa mortar.', 'Pemula', 'Rendah', ['machu picchu', 'inka', 'peru', 'arkeologi'], 'c. 1450', 'general'],
  ['13265', 377, 'Kitab Negarakertagama (Kakawin Desawarnana)', 'Naskah kakawin Jawa Kuno karya Mpu Prapanca tahun 1365 M yang merekam geografi politik, upacara, dan struktur wilayah Kerajaan Majapahit.', 'Menengah', 'Rendah', ['negarakertagama', 'mpu prapanca', 'naskah kuno', 'majapahit'], '1365', 'general'],
  ['13266', 377, 'Batu Rosetta (Rosetta Stone)', 'Prasasti granodiorit tahun 196 SM berisi dekret dwibahasa dalam aksara Hieroglif, Demotik, dan Yunani Kuno yang menjadi kunci penguraian aksara Mesir Kuno oleh Champollion.', 'Menengah', 'Rendah', ['batu rosetta', 'hieroglif', 'prasasti', 'arkeologi'], '196 SM', 'general'],

  // 378–381: Sosiologi, Politik, Ekonomi, Hukum
  ['13267', 378, 'Antropologi dan Keberagaman Suku Bangsa Indonesia', 'Kajian ilmiah tentang lebih dari 1.300 kelompok etnik Nusantara dengan bahasa, sistem kekerabatan, arsitektur adat, dan kearifan ekologi masing-masing.', 'Pemula', 'Rendah', ['antropologi', 'suku bangsa', 'nusantara', 'sosiologi'], '2026', 'general'],
  ['13268', 378, 'Urbanisasi dan Transisi Demografi', 'Proses perpindahan penduduk dari desa ke kota serta perubahan rasio usia penduduk yang memengaruhi ketahanan pangan, perumahan, dan layanan publik.', 'Pemula', 'Rendah', ['urbanisasi', 'demografi', 'penduduk', 'sosiologi'], '2026', 'general'],
  ['13269', 379, 'Sistem Pemerintahan Demokrasi dan Republik', 'Prinsip kedaulatan rakyat, pemisahan kekuasaan eksekutif-legislatif-yudikatif (Trias Politica), pemilihan umum, serta perlindungan konstitusi.', 'Pemula', 'Rendah', ['demokrasi', 'republik', 'pemerintahan', 'konstitusi'], '2026', 'general'],
  ['13270', 379, 'Perserikatan Bangsa-Bangsa (PBB)', 'Organisasi antarpemerintah global yang didirikan pada 24 Oktober 1945 pasca-Perang Dunia II untuk menjaga perdamaian internasional, hak asasi manusia, dan kerja sama pembangunan.', 'Pemula', 'Rendah', ['pbb', 'hubungan internasional', 'diplomasi', '1945'], '1945–2026', 'general', undefined, 'Perserikatan Bangsa-Bangsa (PBB) adalah organisasi internasional antarnegara yang didirikan pada 24 Oktober 1945 oleh 51 negara pendiri di San Francisco untuk memelihara perdamaian dunia dan kerja sama kemanusiaan.', [{ label: 'Tanggal Berdiri', value: '24 Oktober 1945 (Piagam PBB)' }, { label: 'Markas Besar', value: 'New York, Amerika Serikat' }, { label: 'Organ Utama', value: 'Majelis Umum, Dewan Keamanan, Dewan Ekonomi-Sosial, Mahkamah Internasional, Sekretariat' }]],
  ['13271', 380, 'Ekonomi Mikro', 'Cabang ilmu ekonomi yang menganalisis pengambilan keputusan rumah tangga dan perusahaan terkait permintaan, penawaran, elastisitas, dan pembentukan harga pasar.', 'Pemula', 'Rendah', ['ekonomi mikro', 'permintaan', 'penawaran', 'harga'], '2026', 'general', undefined, 'Ekonomi mikro adalah cabang ilmu ekonomi yang mempelajari perilaku pelaku ekonomi individual—konsumen, pekerja, dan produsen—dalam mengalokasikan sumber daya terbatas di pasar.', [{ label: 'Bidang', value: 'Ilmu Ekonomi' }, { label: 'Fokus Kajian', value: 'Hukum permintaan & penawaran, elastisitas harga, biaya produksi, struktur pasar' }]],
  ['13272', 380, 'Bank Sentral dan Kebijakan Moneter', 'Lembaga otoritas moneter suatu negara (seperti Bank Indonesia) yang berwenang menjaga stabilitas nilai mata uang, mengatur jumlah uang beredar, serta mengendalikan inflasi.', 'Pemula', 'Rendah', ['bank sentral', 'bank indonesia', 'kebijakan moneter', 'inflasi'], '2026', 'general'],
  ['13273', 381, 'Hukum Pidana dan Peradilan Pidana', 'Cabang hukum publik yang mengatur perbuatan yang dilarang negara karena mengancam ketertiban umum beserta sanksi pidana yang dijatuhkan melalui proses peradilan.', 'Pemula', 'Rendah', ['hukum pidana', 'kuhp', 'peradilan', 'hukum'], '2026', 'general'],
  ['13274', 381, 'Deklarasi Universal Hak Asasi Manusia (1948)', 'Piagam internasional PBB 10 Desember 1948 yang menetapkan standar hak dasar martabat manusia, kesetaraan di depan hukum, dan kebebasan sipil.', 'Pemula', 'Rendah', ['ham', 'hak asasi manusia', 'pbb', '1948'], '1948', 'general'],

  // 382–385: Agama, Filsafat, Bahasa, Sastra
  ['13275', 382, 'Agama-Agama Besar Dunia (Ikhtisar Komparatif)', 'Artikel induk mengenai tradisi keagamaan besar di dunia—Islam, Kristen, Katolik, Hindu, Buddha, Yudaisme, Konghucu—sejarah kemunculan, kitab suci, serta nilai kemanusiaan universal.', 'Pemula', 'Rendah', ['agama dunia', 'islam', 'kristen', 'hindu', 'buddha', 'konghucu'], '2026', 'general'],
  ['13276', 382, 'Mitologi Yunani Kuno', 'Kumpulan kisah suci dan legenda kosmologi Yunani Kuno mengenai dewa-dewi Olimpus, pahlawan seperti Herakles dan Odisseus, serta cerminan nilai budaya Yunani klasik.', 'Pemula', 'Rendah', ['mitologi yunani', 'olimpus', 'mitologi', 'budaya'], '2026', 'general'],
  ['13277', 383, 'Logika Formal dan Epistemologi', 'Cabang filsafat yang mengkaji aturan penalaran sahih (deduksi, induksi, abduksi), penarikan kesimpulan bebas sesat pikir, serta hakikat pengetahuan ilmiah.', 'Pemula', 'Rendah', ['filsafat', 'logika formal', 'epistemologi', 'penalaran'], '2026', 'general'],
  ['13278', 383, 'Pancasila sebagai Filsafat Negara Indonesia', 'Kajian filosofis lima sila Pancasila yang dirumuskan para pendiri bangsa sebagai titik temu nilai ketuhanan, kemanusiaan, persatuan, musyawarah, dan keadilan sosial.', 'Pemula', 'Rendah', ['pancasila', 'filsafat indonesia', 'dasar negara'], '1945–2026', 'general'],
  ['13279', 384, 'Bahasa Indonesia (Sejarah dan Ejaan)', 'Perkembangan Bahasa Indonesia dari bahasa Melayu pasar, Sumpah Pemuda 1928, EYD, hingga menjadi bahasa resmi negara dan bahasa ilmu pengetahuan nasional.', 'Pemula', 'Rendah', ['bahasa indonesia', 'eyd', 'linguistik', 'melayu'], '2026', 'general'],
  ['13280', 384, 'Aksara Nusantara (Sejarah Evolusi Tulisan Tradisional)', 'Artikel induk mengenai sistem aksara tradisional Indonesia turunan Pallawa India Selatan, meliputi Aksara Jawa Hanacaraka, Aksara Sunda, Aksara Bali, Lontara Bugis-Makassar, Surat Batak, dan Aksara Rejang.', 'Menengah', 'Rendah', ['aksara nusantara', 'hanacaraka', 'lontara', 'pallawa', 'sistem tulisan'], '2026', 'general'],
  ['13281', 385, 'Sastra Indonesia Modern', 'Jejak sastra Indonesia modern dari Balai Pustaka, Pujangga Baru, puisi Angkatan 45 Chairil Anwar, hingga Tetralogi Buru karya Pramoedya Ananta Toer.', 'Pemula', 'Rendah', ['sastra indonesia', 'chairil anwar', 'pramoedya', 'puisi'], 'Abad ke-20', 'general'],
  ['13282', 385, 'Sureq Galigo (Epos Klasik Bugis)', 'Karya sastra epik mitologi Bugis berbahasa Bugis Kuno yang tercatat sebagai salah satu naskah sastra terpanjang di dunia dan diakui Memory of the World UNESCO.', 'Menengah', 'Rendah', ['la galigo', 'sureq galigo', 'sastra klasik', 'bugis'], 'Abad 14–19', 'general'],

  // 386–390: Seni, Arsitektur, Musik, Film, Olahraga, Permainan
  ['13283', 386, 'Batik Indonesia (Warisan Budaya UNESCO)', 'Seni rupa tekstil pewarnaan rintang menggunakan lilin malam dan canting dari Jawa serta daerah Nusantara yang diakui UNESCO sebagai Warisan Budaya Takbenda sejak 2009.', 'Pemula', 'Rendah', ['batik', 'canting', 'unesco', 'seni indonesia'], '2009–2026', 'general'],
  ['13284', 386, 'Arsitektur Vernakular Nusantara', 'Artikel induk arsitektur adat Indonesia yang dirancang adaptif terhadap gempa bumi, iklim tropis lembap, dan struktur sosial lokal—meliputi Rumah Gadang, Tongkonan, Joglo, Rumah Panjang Dayak, dan Honai.', 'Pemula', 'Rendah', ['arsitektur tradisional', 'vernakular nusantara', 'rumah adat'], '2026', 'general'],
  ['13285', 387, 'Gamelan Jawa (Larasan Slendro dan Pelog)', 'Ansambel musik tradisional Indonesia berbahan perunggu tempa dengan dua sistem tangga nada slendro dan pelog yang berfungsi dalam seni karawitan serta pertunjukan wayang.', 'Pemula', 'Rendah', ['gamelan jawa', 'slendro', 'pelog', 'musik tradisional'], '2026', 'general'],
  ['13286', 387, 'Teori Dasar Musik dan Akustik Bunyi', 'Konsep tinggi nada (frekuensi Hz), interval, akor, birama, serta prinsip resonansi instrumen tiup, petik, dan perkusi.', 'Pemula', 'Rendah', ['teori musik', 'notasi', 'akustik', 'tangga nada'], '2026', 'general'],
  ['13287', 388, 'Sejarah Perfilman Dunia dan Sinema Awal', 'Perkembangan sinema dari proyektor Lumière Brothers (1895), era film bisu, penemuan film bersuara-berwarna, hingga sinematografi digital modern.', 'Pemula', 'Rendah', ['film', 'sejarah perfilman', 'sinematografi'], '1895–2026', 'general'],
  ['13288', 389, 'Sejarah Olimpiade (Kuno hingga Modern)', 'Tradisi pesta olahraga multievent dari Olympia Yunani Kuno (776 SM) hingga kebangkitan Olimpiade Modern oleh Pierre de Coubertin pada 1896 di Athena.', 'Pemula', 'Rendah', ['olimpiade', 'olahraga', 'sejarah olimpiade'], '776 SM–2026', 'general'],
  ['13289', 390, 'Catur (Permainan Papan Strategi Klasik)', 'Permainan papan strategi dua pemain di atas papan 64 petak berakar dari Chaturanga India abad ke-6 yang melatih kalkulasi taktis, pengenalan pola, dan perencanaan jangka panjang.', 'Pemula', 'Rendah', ['catur', 'chaturanga', 'permainan papan', 'strategi'], '2026', 'general'],

  // 391–394: Pendidikan, Psikologi, Kedokteran, Farmakologi
  ['13290', 391, 'Pedagogi', 'Pedagogi adalah ilmu sekaligus seni mendidik dan membimbing peserta didik melalui perencanaan pembelajaran, metode pengajaran, psikologi perkembangan, dan evaluasi agar potensi intelektual, karakter, dan keterampilan berkembang optimal.', 'Pemula', 'Rendah', ['pedagogi', 'pendidikan', 'ilmu mendidik', 'kurikulum', 'pembelajaran'], '2026', 'general', undefined, 'Pedagogi adalah disiplin ilmu yang mempelajari prinsip, teori, strategi, dan seni dalam proses mendidik serta mengajar peserta didik—mencakup perancangan kurikulum, interaksi pendidik-siswa, lingkungan belajar, hingga asesmen capaian belajar. Secara historis berakar dari bahasa Yunani Kuno "paidagogia" (membimbing anak). Di dalamnya berkembang beragam kerangka terapan seperti Taksonomi Bloom, Metode Montessori, Konstruktivisme Piaget, Teori Sosiokultural Vygotsky, dan Sistem Among Ki Hajar Dewantara.', [{ label: 'Etimologi', value: 'Yunani Kuno: paidagogia (paidos = anak, agogos = pemimpin/pembimbing)' }, { label: 'Ruang Lingkup Utama', value: 'Filosofi pendidikan, didaktik (metode mengajar), perkembangan peserta didik, manajemen kelas, dan asesmen' }, { label: 'Pembeda dengan Andragogi', value: 'Pedagogi berfokus pada pendidikan anak/usia sekolah dengan bimbingan terstruktur; andragogi berfokus pada pembelajaran orang dewasa mandiri' }, { label: 'Kerangka Terapan Terkait', value: 'Taksonomi Bloom, Metode Montessori, Konstruktivisme, Sistem Among (Ing Ngarso Sung Tulodo, Ing Madyo Mangun Karso, Tut Wuri Handayani)' }]],
  ['13291', 392, 'Psikologi Kognitif', 'Cabang ilmu psikologi yang meneliti proses mental internal manusia meliputi persepsi sensorik, atensi, penyimpanan memori jangka pendek-panjang, bahasa, dan pemecahan masalah.', 'Pemula', 'Rendah', ['psikologi kognitif', 'memori', 'persepsi', 'kognitif'], '2026', 'general', undefined, 'Psikologi kognitif adalah cabang ilmu psikologi yang mempelajari bagaimana manusia menerima informasi, mengolahnya di dalam pikiran, menyimpannya dalam ingatan, mengambil keputusan, serta memecahkan masalah.', [{ label: 'Topik Inti', value: 'Atensi, persepsi, memori kerja, memori jangka panjang, penalaran, dan bahasa' }, { label: 'Tokoh Pelopor', value: 'Ulric Neisser, George A. Miller, Noam Chomsky, Jean Piaget' }]],
  ['13292', 393, 'Sistem Peredaran Darah Manusia', 'Sistem organ kardiovaskular terdiri atas jantung empat ruang, arteri, kapiler, dan vena yang memompa darah pembawa oksigen, nutrisi, serta sel imun ke seluruh jaringan tubuh.', 'Pemula', 'Rendah', ['sistem peredaran darah', 'jantung', 'anatomi', 'kardiovaskular'], '2026', 'general'],
  ['13293', 393, 'Epidemiologi Penyakit Menular Tropis', 'Kajian pola penyebaran, faktor vektor, serta pencegahan penyakit infeksi di wilayah iklim tropis seperti demam berdarah dengue, malaria, tifoid, dan leptospirosis.', 'Menengah', 'Sedang', ['epidemiologi', 'penyakit tropis', 'vektor', 'kesehatan masyarakat'], '2026', 'general'],
  ['13294', 394, 'Penisilin dan Sejarah Antibiotik', 'Golongan obat antibakteri beta-laktam pertama di dunia yang ditemukan Alexander Fleming pada 1928 dari kapang Penicillium untuk menghambat sintesis dinding sel bakteri.', 'Pemula', 'Sedang', ['penisilin', 'antibiotik', 'alexander fleming', 'farmakologi'], '1928–2026', 'general'],

  // 395: Biologi Sel, Genetika & Evolusi
  ['13295', 395, 'Biologi Sel dan Organel Sel', 'Studi tentang unit struktural dan fungsional terkecil makhluk hidup beserta organel utamanya seperti nukleus, mitokondria, ribosom, retikulum endoplasma, dan membran sel.', 'Pemula', 'Rendah', ['biologi sel', 'organel sel', 'mitokondria', 'nukleus'], '2026', 'general'],
  ['13296', 395, 'Asam Deoksiribonukleat (DNA)', 'Makromolekul asam nukleat berbentuk heliks ganda di dalam inti sel yang menyimpan cetak biru instruksi genetik pewarisan sifat seluruh organisme seluler.', 'Menengah', 'Rendah', ['dna', 'genetika', 'heliks ganda', 'biologi molekuler'], '2026', 'general'],
  ['13297', 395, 'Fotosintesis', 'Proses biokimia pada tumbuhan hijau, alga, dan sianobakteri yang menangkap energi cahaya matahari lewat klorofil untuk mengubah karbon dioksida dan air menjadi glukosa serta oksigen.', 'Pemula', 'Rendah', ['fotosintesis', 'klorofil', 'glukosa', 'biologi'], '2026', 'general'],

  // 344: Mamalia Kaki Empat Herbivora Indonesia & Dunia 001 — RUSA & CERVIDAE DUNIA!
  ['13298', 344, 'Rusa (Cervidae)', 'Rusa adalah kelompok mamalia herbivora pemamah biak (famili Cervidae, ordo Artiodactyla) yang dicirikan oleh pertumbuhan ranggah bertulang (antler) pada pejantan—berbeda dari tanduk permanen sapi/kambing karena ranggah rusa luruh dan tumbuh ulang setiap tahun. Di Indonesia terdapat tiga spesies asli utama: Rusa Sambar (Rusa unicolor), Rusa Timor (Rusa timorensis), dan Rusa Bawean (Axis kuhlii), sementara di dunia terdapat sekitar 40+ spesies termasuk Rusa Tutul, Rusa Merah, Rusa Kutub (Reindeer), Rusa Ekor Putih, dan Rusa Besar (Moose).', 'Pemula', 'Rendah', ['rusa', 'cervidae', 'ranggah', 'mamalia', 'herbivora', 'mamalia kaki 4', 'rusa indonesia', 'rusa dunia'], '2026', 'general'],
  ['13299', 344, 'Rusa Tutul (Axis axis)', 'Spesies rusa berukuran sedang asli anak benua India dan Sri Lanka dengan bulu cokelat kemerahan berbintik putih permanen sepanjang hidupnya.', 'Pemula', 'Rendah', ['rusa', 'rusa tutul', 'axis axis', 'cervidae', 'chital', 'mamalia kaki 4'], '2026', 'specific', '13298'],
  ['13300', 344, 'Rusa Merah (Cervus elaphus)', 'Salah satu spesies rusa terbesar yang menghuni hutan dan padang rumput Eropa, Asia Barat, hingga Afrika Utara dengan ranggah jantan bercabang lebat.', 'Pemula', 'Rendah', ['rusa', 'rusa merah', 'cervus elaphus', 'cervidae', 'mamalia kaki 4'], '2026', 'specific', '13298'],
  ['13301', 344, 'Rusa Kutub / Reindeer (Rangifer tarandus)', 'Spesies rusa wilayah Arktik dan sub-Arktik Eurasia–Amerika Utara; unik karena baik jantan maupun betina sama-sama menumbuhkan ranggah.', 'Pemula', 'Rendah', ['rusa', 'rusa kutub', 'reindeer', 'caribou', 'rangifer tarandus', 'mamalia kaki 4'], '2026', 'specific', '13298'],
  ['13302', 344, 'Rusa Ekor Putih (Odocoileus virginianus)', 'Rusa lincah asli benua Amerika yang mengangkat ekor putihnya seperti bendera peringatan saat berlari menghindari predator.', 'Pemula', 'Rendah', ['rusa', 'rusa ekor putih', 'odocoileus virginianus', 'cervidae', 'mamalia kaki 4'], '2026', 'specific', '13298'],
  ['13303', 344, 'Rusa Besar / Moose (Alces alces)', 'Anggota terbesar dari keluarga rusa (Cervidae) yang dapat mencapai tinggi bahu 2 meter dengan ranggah jantan berbentuk dayung lebar di hutan boreal belahan bumi utara.', 'Pemula', 'Sedang', ['rusa', 'rusa besar', 'moose', 'elk', 'alces alces', 'cervidae', 'mamalia kaki 4'], '2026', 'specific', '13298'],
  // 396: Zoologi Umum, Taksonomi & Fisiologi Hewan 001
  ['13304', 396, 'Klasifikasi Kerajaan Hewan (Animalia)', 'Pembagian sistematik dunia hewan (Animalia) menurut keberadaan tulang belakang—Chordata (Mamalia, Aves, Reptilia, Amfibi, Pisces) dan kelompok invertebrata (Arthropoda, Moluska, Annelida, Cnidaria).', 'Pemula', 'Rendah', ['zoologi', 'animalia', 'vertebrata', 'invertebrata', 'taksonomi'], '2026', 'general'],
  ['13305', 396, 'Adaptasi Trofik Hewan (Rantai Makanan)', 'Pengelompokan hewan berdasarkan sumber makanannya dalam ekosistem: herbivora pemakan tumbuhan, karnivora pemangsa daging, insektivora pemakan serangga, dan omnivora pemakan beragam pakan.', 'Pemula', 'Rendah', ['zoologi', 'herbivora', 'karnivora', 'insektivora', 'omnivora'], '2026', 'general'],

  // 397: Mikrobiologi, Bakteri, Virus & Protista
  ['13306', 397, 'Bakteri (Prokariotik Bersel Tunggal)', 'Mikroorganisme sel tunggal prokariotik tanpa membran inti, berperan sebagai pengurai ekosistem, produsen fermentasi (Lactobacillus), penambat nitrogen (Rhizobium), maupun penyebab infeksi tertentu.', 'Pemula', 'Sedang', ['bakteri', 'mikrobiologi', 'prokariotik', 'fermentasi'], '2026', 'general'],
  ['13307', 397, 'Virus dan Mekanisme Replikasi', 'Agen infeksius sub-mikroskopis berisi materi genetik DNA atau RNA terbungkus kapsid protein yang hanya bereplikasi di dalam sel inang hidup.', 'Menengah', 'Sedang', ['virus', 'virologi', 'rna', 'imunologi'], '2026', 'general'],
  ['13308', 397, 'Protista (Eukariotik Mikroskopis)', 'Kerajaan organisme eukariotik sederhana yang tidak termasuk hewan, tumbuhan, atau jamur—meliputi protozoa seperti Amoeba dan Paramecium serta alga uniseluler.', 'Menengah', 'Rendah', ['protista', 'amoeba', 'paramecium', 'mikrobiologi'], '2026', 'general'],

  // 398–400: Fisika, Kimia, Matematika
  ['13309', 398, 'Hukum Gerak Newton', 'Tiga hukum fundamental mekanika klasik yang dirumuskan Isaac Newton (1687): hukum inersia, hukum gaya F = m·a, dan hukum aksi-reaksi.', 'Pemula', 'Rendah', ['fisika', 'hukum newton', 'mekanika', 'gaya'], '1687', 'general'],
  ['13310', 398, 'Hukum Termodinamika', 'Empat hukum fisika yang mengatur suhu, perpindahan kalor, usaha mekanik, dan arah perubahan entropi pada setiap sistem energi alam semesta.', 'Menengah', 'Rendah', ['termodinamika', 'entropi', 'kalor', 'fisika'], '2026', 'general'],
  ['13311', 398, 'Elektromagnetisme (Persamaan Maxwell)', 'Cabang fisika yang menyatukan gaya listrik dan gaya magnet menjadi satu interaksi elektromagnetik serta menjelaskan cahaya sebagai gelombang elektromagnetik.', 'Menengah', 'Rendah', ['elektromagnetisme', 'maxwell', 'medan magnet', 'fisika'], '2026', 'general'],
  ['13312', 398, 'Mekanika Kuantum', 'Teori fisika fundamental yang menjelaskan sifat diskret energi dan perilaku probabilistik materi pada skala atom serta partikel subatomik.', 'Mahir', 'Rendah', ['mekanika kuantum', 'fisika modern', 'atom', 'foton'], '2026', 'general'],
  ['13313', 399, 'Tabel Periodik Unsur Kimia', 'Susunan sistematis seluruh 118 unsur kimia berdasarkan kenaikan nomor atom (jumlah proton), konfigurasi elektron, dan kemiripan sifat periodik golongan yang dirintis Dmitri Mendeleev (1869).', 'Pemula', 'Rendah', ['tabel periodik', 'unsur kimia', 'mendeleev', 'kimia'], '1869–2026', 'general', undefined, 'Tabel Periodik Unsur Kimia adalah daftar tabular yang mengorganisasi seluruh 118 unsur kimia yang diketahui menurut kenaikan nomor atom (Z), konfigurasi elektron kulit terluar, dan pengulangan sifat kimia berkala (periodisitas).', [{ label: 'Jumlah Unsur Resmi (IUPAC)', value: '118 unsur (Z = 1 Hidrogen hingga Z = 118 Oganeson)' }, { label: 'Struktur', value: '18 golongan vertikal (sifat valensi mirip) dan 7 periode horizontal (jumlah kulit elektron)' }, { label: 'Pelopor', value: 'Dmitri Mendeleev (1869) & Henry Moseley (1913, penyusunan berdasarkan nomor atom)' }]],
  ['13314', 399, 'Hidrogen (H)', 'Unsur kimia pertama dan paling ringan di alam semesta dengan nomor atom 1, menyusun sekitar 75% massa barionik kosmos, bahan bakar bintang, serta pembentuk molekul air (H2O).', 'Pemula', 'Sedang', ['hidrogen', 'h', 'unsur kimia', 'tabel periodik', 'nonlogam'], '2026', 'specific', '13313', 'Hidrogen (H) adalah unsur kimia bernomor atom 1 dan massa atom 1,008 u yang pada kondisi standar berwujud gas diatomik (H2) tak berwarna, tak berbau, dan sangat mudah terbakar.', [{ label: 'Nomor Atom (Z)', value: '1' }, { label: 'Simbol Kimia', value: 'H' }, { label: 'Massa Atom Relatif', value: '1,008 u' }, { label: 'Kelompok Unsur', value: 'Nonlogam Reaktif (Periode 1 · Golongan 1 · Blok s)' }, { label: 'Konfigurasi Elektron', value: '1s¹' }, { label: 'Penemu', value: 'Henry Cavendish (1766); dinamai Antoine Lavoisier (1783)' }, { label: 'Kegunaan Utama', value: 'Sintesis amonia pupuk (Haber-Bosch), sel bahan bakar hidrogen bersih, reaksi fusi Matahari' }]],
  ['13315', 448, 'Reaksi Redoks (Oksidasi-Reduksi)', 'Reaksi kimia perpindahan elektron antarspesi di mana satu zat teroksidasi (melepas elektron) dan zat lain tereduksi (menerima elektron), menjadi dasar kerja baterai dan korosi.', 'Menengah', 'Sedang', ['redoks', 'oksidasi', 'reduksi', 'kimia'], '2026', 'general'],
  ['13316', 400, 'Bilangan Prima', 'Bilangan asli lebih besar dari 1 yang hanya memiliki dua pembagi positif yaitu 1 dan dirinya sendiri (2, 3, 5, 7, 11, 13...), menjadi fondasi aritmetika dan kriptografi RSA.', 'Pemula', 'Rendah', ['bilangan prima', 'teori bilangan', 'matematika'], '2026', 'general'],
  ['13317', 400, 'Teorema Pythagoras', 'Dalil dasar geometri Euklides pada segitiga siku-siku bahwa kuadrat panjang sisi miring sama dengan jumlah kuadrat panjang kedua sisi penyikunya (a² + b² = c²).', 'Pemula', 'Rendah', ['pythagoras', 'geometri', 'segitiga siku-siku', 'matematika'], '2026', 'general'],
  ['13318', 400, 'Kalkulus Diferensial', 'Cabang kalkulus yang mempelajari laju perubahan sesaat suatu fungsi menggunakan konsep limit dan turunan (derivatif) untuk analisis fisika, optimasi, dan teknik.', 'Menengah', 'Rendah', ['kalkulus diferensial', 'turunan', 'limit', 'matematika'], '2026', 'general'],

  // 401–402: Astronomi & Geologi
  ['13319', 401, 'Tata Surya (Sistem Keplanetan Matahari)', 'Sistem keplanetan rumah Bumi yang berpusat pada bintang Matahari dan mengikat delapan planet (Merkurius hingga Neptunus), planet katai, sabuk asteroid, serta komet melalui gravitasi.', 'Pemula', 'Rendah', ['tata surya', 'astronomi', 'matahari', 'planet'], '2026', 'general', undefined, 'Tata Surya adalah sistem benda langit yang terikat secara gravitasi mengelilingi Matahari—terbentuk sekitar 4,6 miliar tahun lalu dari awan gas dan debu nebula surya—yang meliputi empat planet berbatu bagian dalam, dua raksasa gas, dua raksasa es, serta ratusan satelit alami.', [{ label: 'Bintang Pusat', value: 'Matahari (Katai Kuning tipe G2V)' }, { label: 'Planet Bagian Dalam', value: 'Merkurius, Venus, Bumi, Mars' }, { label: 'Planet Bagian Luar', value: 'Jupiter, Saturnus, Uranus, Neptunus' }, { label: 'Usia Sistem', value: '~4,57 miliar tahun' }]],
  ['13320', 401, 'Bumi (Planet Ketiga Tata Surya)', 'Planet terbesar di antara empat planet kebumian (jarak rata-rata 1 SA dari Matahari) dan satu-satunya dunia yang diketahui memiliki lautan air cair di permukaan serta atmosfer kaya oksigen penyokong kehidupan.', 'Pemula', 'Rendah', ['bumi', 'planet bumi', 'tata surya', 'astronomi'], '2026', 'specific', '13319', 'Bumi adalah planet ketiga dari Matahari dalam Tata Surya dengan radius rata-rata 6.371 km, satu satelit alami (Bulan), medan magnet pelindung atmosfer, dan 71% permukaan tertutup air cair.', [{ label: 'Jarak dari Matahari', value: '149,6 juta km (1 Satuan Astronomi)' }, { label: 'Periode Orbit', value: '365,256 hari' }, { label: 'Radius Rata-Rata', value: '6.371 km' }, { label: 'Komposisi Atmosfer', value: '78% N2, 21% O2, 0,9% Ar, 0,04% CO2' }]],
  ['13321', 401, 'Bulan (Satelit Alami Bumi)', 'Satu-satunya satelit alami Bumi yang berjarak rata-rata 384.400 km, mengendalikan siklus pasang surut samudra dan menciptakan fenomena gerhana.', 'Pemula', 'Rendah', ['bulan', 'satelit bumi', 'pasang surut', 'astronomi'], '2026', 'general', '13319'],
  ['13322', 401, 'Galaksi Bima Sakti', 'Galaksi spiral berpalang berdiameter sekitar 100.000 tahun cahaya yang menampung ratusan miliar bintang termasuk Tata Surya di Lengan Orion.', 'Menengah', 'Rendah', ['bima sakti', 'galaksi', 'astronomi'], '2026', 'general'],
  ['13323', 402, 'Tektonik Lempeng dan Cincin Api Pasifik', 'Teori geologi mengenai pergerakan litosfer Bumi yang terpecah menjadi lempeng-lempeng tektonik (Indo-Australia, Eurasia, Pasifik) pemicu jalur gunung api dan gempa bumi.', 'Pemula', 'Sedang', ['tektonik lempeng', 'cincin api', 'geologi', 'gempa bumi'], '2026', 'general'],
  ['13324', 402, 'Siklus Batuan', 'Model geologi mengenai proses transformasi berkelanjutan batuan di kerak Bumi antara tipe batuan beku, batuan sedimen, dan batuan metamorf akibat panas internal dan pelapukan.', 'Menengah', 'Rendah', ['siklus batuan', 'batuan beku', 'batuan sedimen', 'geologi'], '2026', 'general'],

  // 403–407: Komputer, Internet, Teknik, Transportasi, Energi
  ['13325', 403, 'Arsitektur Von Neumann', 'Rancangan arsitektur komputer digital klasik (1945) yang menyatukan unit kontrol, unit aritmetika-logika (ALU), register, dan memori tunggal penyimpan data sekaligus instruksi program.', 'Pemula', 'Rendah', ['arsitektur von neumann', 'komputer', 'cpu', 'ilmu komputer'], '1945–2026', 'general'],
  ['13326', 403, 'Algoritma dalam Ilmu Komputer', 'Urutan langkah komputasional yang terdefinisi jelas dan terbatas untuk menyelesaikan suatu masalah atau mengolah data menjadi keluaran yang terverifikasi.', 'Menengah', 'Rendah', ['algoritma', 'ilmu komputer', 'pemrograman'], '2026', 'general'],
  ['13327', 403, 'Kecerdasan Buatan (Artificial Intelligence)', 'Bidang ilmu komputer yang merancang sistem mampu melakukan penalaran, pengenalan pola, klasifikasi data, dan pengambilan keputusan terukur.', 'Pemula', 'Rendah', ['kecerdasan buatan', 'ai', 'ilmu komputer'], '2026', 'general'],
  ['13328', 404, 'Protokol TCP/IP (Fondasi Internet)', 'Himpunan protokol komunikasi berlapis yang mengatur pengalamatan paket IP serta pengiriman data andal antarperangkat di seluruh jaringan komputer dan Internet.', 'Pemula', 'Rendah', ['tcp/ip', 'internet', 'protokol jaringan', 'jaringan'], '2026', 'general'],
  ['13329', 404, 'Kriptografi Modern (AES dan RSA)', 'Ilmu pengamanan komunikasi dan penyimpanan data menggunakan sandi matematis kunci simetris (AES) serta kriptografi kunci publik (RSA/ECC).', 'Menengah', 'Rendah', ['kriptografi', 'aes', 'rsa', 'keamanan siber'], '2026', 'general'],
  ['13330', 405, 'Rekayasa Jembatan', 'Cabang teknik sipil yang merancang struktur penghubung bentang sungai, lembah, atau selat dengan memperhitungkan beban tekan, tarik, geser, angin, dan gempa.', 'Menengah', 'Rendah', ['rekayasa jembatan', 'teknik sipil', 'struktur'], '2026', 'general'],
  ['13331', 406, 'Kendaraan Listrik dan Motor Traksi', 'Kendaraan bertenaga energi listrik yang disimpan dalam paket baterai (Li-ion/LFP) untuk menggerakkan motor induksi atau motor magnet permanen dengan efisiensi energi tinggi.', 'Pemula', 'Rendah', ['kendaraan listrik', 'transportasi', 'motor listrik'], '2026', 'general'],
  ['13332', 407, 'Energi Panas Bumi (Geotermal)', 'Sumber energi terbarukan yang memanfaatkan uap dan fluida panas dari reservoir batuan bawah kerak Bumi vulkanik untuk memutar turbin pembangkit listrik rendah emisi.', 'Pemula', 'Sedang', ['energi panas bumi', 'geotermal', 'energi terbarukan'], '2026', 'general'],

  // 408–410: Pertanian Modern, Kuliner, Pariwisata & UNESCO
  ['13333', 408, 'Bank Benih Global Svalbard', 'Fasilitas penyimpanan cadangan benih tanaman pangan dunia di Pulau Spitsbergen Norwegia pada suhu -18°C untuk melindungi keanekaragaman genetik tanaman dari krisis global.', 'Pemula', 'Rendah', ['bank benih svalbard', 'pertanian modern', 'plasma nutfah'], '2008–2026', 'general'],
  ['13334', 409, 'Tempe Nusantara (Fermentasi Kedelai)', 'Pangan fungsional asli Jawa Indonesia yang dibuat lewat fermentasi kedelai rebus menggunakan kapang Rhizopus oligosporus menjadi balok protein nabati padat kaya vitamin B.', 'Pemula', 'Rendah', ['tempe', 'fermentasi', 'kuliner indonesia', 'rhizopus'], '2026', 'general'],
  ['13335', 409, 'Nasi Goreng Indonesia', 'Hidangan nasi tumis berbumbu bawang merah, bawang putih, terasi atau kecap manis yang menjadi salah satu sajian kuliner khas paling populer dari Indonesia.', 'Pemula', 'Rendah', ['nasi goreng', 'kuliner indonesia', 'gastronomi'], '2026', 'general'],
  ['13336', 410, 'Taman Nasional di Indonesia (Ikhtisar Konservasi)', 'Artikel induk sistem kawasan pelestarian alam Indonesia yang memiliki ekosistem asli—seperti Komodo, Ujung Kulon, Gunung Leuser, Tanjung Puting, dan Lorentz—dikelola dengan sistem zonasi.', 'Pemula', 'Rendah', ['taman nasional', 'konservasi indonesia', 'pariwisata'], '2026', 'general'],
  ['13337', 410, 'Daftar Situs Warisan Dunia UNESCO di Indonesia', 'Ringkasan situs budaya dan alam Indonesia yang masuk daftar UNESCO: Borobudur, Prambanan, Sangiran, Subak Bali, Ombilin Sawahlunto, Sumbu Filosofis Yogyakarta, Ujung Kulon, Komodo, Lorentz, dan Sumatra.', 'Pemula', 'Rendah', ['unesco', 'warisan dunia', 'pariwisata indonesia', 'cagar budaya'], '2024', 'list'],
  ['13338', 410, 'Museum Nasional Indonesia', 'Museum arkeologi, sejarah, etnografi, dan geografi terlengkap di Jalan Medan Merdeka Barat Jakarta (dikenal sebagai Gedung Gajah) yang menyimpan lebih dari 140.000 koleksi benda bersejarah Nusantara.', 'Pemula', 'Rendah', ['museum nasional', 'gedung gajah', 'jakarta', 'museum'], '2026', 'general'],
];

export const CATALOG_UNIVERSAL: RawCatalogTuple[] = RAW_UNIVERSAL.map(
  ([id, categoryId, title, summary, difficulty, riskLevel, keywords]) => [
    id,
    categoryId,
    title,
    summary,
    difficulty,
    riskLevel,
    keywords,
  ]
);

export const UNIVERSAL_ITEM_EXTRAS = new Map<
  string,
  {
    dataYear?: string;
    articleKind?: 'general' | 'specific' | 'list' | 'history' | 'location';
    parentArticleId?: string;
    wikiMeta?: WikiSpeciesMeta;
    conceptDefinition?: string;
    domainFacts?: { label: string; value: string }[];
  }
>([
  ['13298', {
    dataYear: '2026',
    articleKind: 'general',
    wikiMeta: {
      commonName: 'Rusa (Cervidae)',
      latinName: 'Cervidae',
      kingdom: 'Animalia',
      divisionOrPhylum: 'Chordata',
      className: 'Mammalia',
      order: 'Artiodactyla',
      family: 'Cervidae',
      genus: 'Rusa / Cervus / Axis / Rangifer',
      habitat: 'Hutan hujan, hutan gugur, padang savana, rawa, hingga tundra Arktik',
      distribution: 'Asia (termasuk Indonesia), Eropa, Amerika Utara & Selatan, dan introduksi Oseania',
      conservationStatus: 'Bervariasi menurut spesies (LC hingga Kritis/CR pada Rusa Bawean)',
      identifyingTraits: 'Herbivora pemamah biak berkaki ramping; jantan (dan betina pada Reindeer) menumbuhkan ranggah bertulang (antler) yang berganti tiap tahun',
      ecologyAndRole: 'berperan penting sebagai pemakan tumbuhan pengendali vegetasi bawah sekaligus mangsa utama predator puncak dalam rantai makanan',
    },
  }],
  ['13299', {
    dataYear: '2026',
    articleKind: 'specific',
    parentArticleId: '13298',
    wikiMeta: {
      commonName: 'Rusa Tutul',
      latinName: 'Axis axis',
      kingdom: 'Animalia',
      divisionOrPhylum: 'Chordata',
      className: 'Mammalia',
      order: 'Artiodactyla',
      family: 'Cervidae',
      genus: 'Axis',
      habitat: 'Padang rumput berhutan dan savana terbuka dekat sumber air',
      distribution: 'India, Nepal, Bangladesh, Sri Lanka (serta beberapa taman koleksi)',
      conservationStatus: 'Risiko Rendah (LC)',
      identifyingTraits: 'Bulu cokelat keemasan dengan bintik-bintik putih terang yang menetap hingga dewasa dan ranggah jantan melengkung tiga cabang',
      ecologyAndRole: 'sering mencari makan bersama kawanan monyet langur yang memberi peringatan dini terhadap predator',
    },
  }],
  ['13300', {
    dataYear: '2026',
    articleKind: 'specific',
    parentArticleId: '13298',
    wikiMeta: {
      commonName: 'Rusa Merah',
      latinName: 'Cervus elaphus',
      kingdom: 'Animalia',
      divisionOrPhylum: 'Chordata',
      className: 'Mammalia',
      order: 'Artiodactyla',
      family: 'Cervidae',
      genus: 'Cervus',
      habitat: 'Hutan beriklim sedang, perbukitan terbuka, dan padang semak',
      distribution: 'Eropa, Pegunungan Kaukasus, Asia Kecil, dan Afrika Barat Laut',
      conservationStatus: 'Risiko Rendah (LC)',
      identifyingTraits: 'Bertubuh besar kekar berwarna cokelat kemerahan saat musim panas dengan ranggah jantan bercabang banyak membentuk mahkota',
      ecologyAndRole: 'menjaga keseimbangan regenerasi semak dan hutan terbuka beriklim sedang',
    },
  }],
  ['13301', {
    dataYear: '2026',
    articleKind: 'specific',
    parentArticleId: '13298',
    wikiMeta: {
      commonName: 'Rusa Kutub (Reindeer)',
      latinName: 'Rangifer tarandus',
      kingdom: 'Animalia',
      divisionOrPhylum: 'Chordata',
      className: 'Mammalia',
      order: 'Artiodactyla',
      family: 'Cervidae',
      genus: 'Rangifer',
      habitat: 'Tundra Arktik dan hutan taiga boreal bersalju',
      distribution: 'Skandinavia, Siberia, Kanada, Alaska, dan Greenland',
      conservationStatus: 'Rentan (VU)',
      identifyingTraits: 'Kuku lebar beradaptasi berjalan di salju/lumpur; satu-satunya spesies rusa di mana jantan dan betina sama-sama memiliki ranggah',
      ecologyAndRole: 'bermigrasi jarak jauh memakan lumut kerak reindeer lichen dan menopang budaya penggembala Arktik',
    },
  }],
  ['13302', {
    dataYear: '2026',
    articleKind: 'specific',
    parentArticleId: '13298',
    wikiMeta: {
      commonName: 'Rusa Ekor Putih',
      latinName: 'Odocoileus virginianus',
      kingdom: 'Animalia',
      divisionOrPhylum: 'Chordata',
      className: 'Mammalia',
      order: 'Artiodactyla',
      family: 'Cervidae',
      genus: 'Odocoileus',
      habitat: 'Hutan tepi ladang, semak belukar, dan rawa berhutan',
      distribution: 'Kanada, Amerika Serikat, Meksiko hingga Amerika Selatan bagian utara',
      conservationStatus: 'Risiko Rendah (LC)',
      identifyingTraits: 'Bagian bawah ekor berwarna putih mencolok yang diangkat tegak saat melompat kabur sebagai sinyal bahaya bagi kawanannya',
      ecologyAndRole: 'herbivora adaptif di lanskap hutan dan pinggiran pedesaan benua Amerika',
    },
  }],
  ['13303', {
    dataYear: '2026',
    articleKind: 'specific',
    parentArticleId: '13298',
    wikiMeta: {
      commonName: 'Rusa Besar (Moose)',
      latinName: 'Alces alces',
      kingdom: 'Animalia',
      divisionOrPhylum: 'Chordata',
      className: 'Mammalia',
      order: 'Artiodactyla',
      family: 'Cervidae',
      genus: 'Alces',
      habitat: 'Hutan boreal berawa, danau dangkal, dan lembah sungai utara',
      distribution: 'Kanada, Alaska, Skandinavia, Negara Baltik, dan Rusia',
      conservationStatus: 'Risiko Rendah (LC)',
      identifyingTraits: 'Anggota famili Cervidae terbesar di dunia dengan ranggah lebar memipih seperti telapak tangan (palmate) dan moncong besar menjuntai',
      ecologyAndRole: 'perenang tangguh yang memakan tumbuhan air kaya mineral serta ranting pohon muda hutan utara',
    },
  }],
  ...RAW_UNIVERSAL.filter(
    ([id]) => !['13298', '13299', '13300', '13301', '13302', '13303'].includes(id)
  ).map(
    ([id, , , , , , , dataYear, articleKind, parentArticleId, conceptDefinition, domainFacts]) =>
      [
        id,
        {
          dataYear,
          articleKind,
          parentArticleId,
          conceptDefinition,
          domainFacts,
        },
      ] as const
  ),
]);
