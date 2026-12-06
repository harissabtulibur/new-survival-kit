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
  ('general' | 'specific')?, // 8: optional articleKind
  string? // 9: optional parentArticleId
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
  ['13223', 373, 'Mesir', 'Negara lintas benua di Afrika Utara dan Semenanjung Sinai, beribu kota di Kairo, berpusat pada peradaban lembah Sungai Nil.', 'Pemula', 'Rendah', ['mesir', 'kairo', 'sungai nil', 'afrika utara'], '2026', 'general'],
  ['13224', 373, 'Samudra Pasifik', 'Samudra terluas dan terdalam di Bumi yang mencakup sekitar sepertiga luas permukaan planet dan mencakup Palung Mariana (sekitar 10.984 meter).', 'Pemula', 'Rendah', ['samudra pasifik', 'palung mariana', 'laut', 'geografi'], '2026', 'general'],
  ['13225', 373, 'Gunung Everest', 'Puncak tertinggi di dunia di Pegunungan Himalaya pada perbatasan Nepal dan Tiongkok (Tibet) dengan ketinggian sekitar 8.848,86 meter di atas permukaan laut.', 'Pemula', 'Rendah', ['gunung everest', 'himalaya', 'nepal', 'pegunungan'], '2020', 'general'],
  ['13226', 373, 'Sungai Nil', 'Salah satu sungai terpanjang di dunia (~6.650 km) di Afrika Timur Laut yang mengalir ke utara melalui Uganda, Sudan, dan Mesir menuju Laut Tengah.', 'Pemula', 'Rendah', ['sungai nil', 'mesir', 'sungai terpanjang', 'afrika'], '2026', 'general'],
  ['13227', 373, 'Sungai Amazon', 'Sungai dengan debit air terbesar di dunia di Amerika Selatan, mengalir melintasi Peru, Kolombia, dan Brasil melalui hutan hujan tropis Amazon.', 'Pemula', 'Rendah', ['sungai amazon', 'brasil', 'hutan amazon', 'sungai'], '2026', 'general'],
  ['13228', 373, 'Gurun Sahara', 'Gurun panas terluas di dunia (~9,2 juta km²) yang membentang melintasi Afrika Utara dari Samudra Atlantik hingga Laut Merah.', 'Pemula', 'Rendah', ['gurun sahara', 'afrika', 'gurun', 'geografi'], '2026', 'general'],
  ['13229', 373, 'Tiongkok', 'Negara di Asia Timur beribu kota di Beijing dengan sejarah peradaban tertulis lebih dari tiga milenium dan topografi beragam dari Dataran Tinggi Tibet hingga Sungai Yangtze.', 'Pemula', 'Rendah', ['tiongkok', 'beijing', 'asia timur', 'negara'], '2026', 'general'],
  ['13230', 373, 'India', 'Negara di Asia Selatan beribu kota di New Delhi, berpenduduk terbanyak di dunia, dibatasi Pegunungan Himalaya di utara dan Samudra Hindia di selatan.', 'Pemula', 'Rendah', ['india', 'new delhi', 'asia selatan', 'negara'], '2026', 'general'],

  // 374: Provinsi, Kota & Bentang Alam Indonesia
  ['13231', 374, 'Jakarta', 'Kota metropolitan terbesar sekaligus pusat pemerintahan dan ekonomi Indonesia di pesisir barat laut Pulau Jawa pada muara Sungai Ciliwung.', 'Pemula', 'Rendah', ['jakarta', 'ibu kota', 'jawa', 'kota indonesia'], '2026', 'general'],
  ['13232', 374, 'Pulau Jawa', 'Pulau terpadat di Indonesia dan dunia, memanjang di bagian selatan Nusantara dengan rangkaian gunung api aktif dan dataran aluvial subur.', 'Pemula', 'Rendah', ['pulau jawa', 'jawa', 'geografi indonesia'], '2026', 'general'],
  ['13233', 374, 'Pulau Sumatra', 'Pulau terbesar keenam di dunia di bagian barat Indonesia, dibelah Pegunungan Bukit Barisan dan memiliki Danau Toba serta hutan hujan tropis Leuser-Kerinci.', 'Pemula', 'Rendah', ['pulau sumatra', 'sumatra', 'bukit barisan'], '2026', 'general'],
  ['13234', 374, 'Pulau Kalimantan', 'Pulau terbesar ketiga di dunia yang terbagi antara Indonesia, Malaysia, dan Brunei, dialiri sungai-sungai raksasa seperti Kapuas, Barito, dan Mahakam.', 'Pemula', 'Rendah', ['kalimantan', 'borneo', 'sungai kapuas'], '2026', 'general'],
  ['13235', 374, 'Pulau Sulawesi', 'Pulau unik berbentuk huruf K di kawasan Wallacea yang dikenal dengan keanekaragaman fauna endemik, danau tektonik purba (Matano, Poso), serta pegunungan karst.', 'Pemula', 'Rendah', ['sulawesi', 'wallacea', 'danau poso'], '2026', 'general'],
  ['13236', 374, 'Pulau Papua', 'Pulau terbesar kedua di dunia di ujung timur Nusantara yang memiliki keanekaragaman hayati luar biasa serta puncak bersalju Pegunungan Jayawijaya (Puncak Jaya).', 'Pemula', 'Rendah', ['papua', 'jayawijaya', 'puncak jaya'], '2026', 'general'],
  ['13237', 374, 'Danau Toba', 'Danau vulkanik-tektonik terbesar di Indonesia dan kaldera supervulkan terbesar di dunia (~100 x 30 km) di Sumatra Utara dengan Pulau Samosir di tengahnya.', 'Pemula', 'Rendah', ['danau toba', 'samosir', 'kaldera', 'sumatra utara'], '2026', 'general'],
  ['13238', 374, 'Gunung Tambora', 'Gunung api stratovolcano di Pulau Sumbawa, NTB, yang letusan dahsyatnya pada April 1815 (VEI 7) memicu "Tahun Tanpa Musim Panas" secara global pada 1816.', 'Menengah', 'Sedang', ['gunung tambora', 'sumbawa', 'letusan 1815', 'gunung berapi'], '1815', 'general'],
  ['13239', 374, 'Gunung Krakatau', 'Kompleks gunung api kaldera di Selat Sunda antara Jawa dan Sumatra yang meletus dahsyat pada 26–27 Agustus 1883 dan melahirkan Anak Krakatau pada 1927.', 'Pemula', 'Sedang', ['krakatau', 'selat sunda', 'letusan 1883', 'gunung berapi'], '1883', 'general'],
  ['13240', 374, 'Sungai Kapuas', 'Sungai terpanjang di Indonesia (~1.143 km) yang mengalir dari Pegunungan Muller di Kalimantan Barat menuju Laut Cina Selatan.', 'Pemula', 'Rendah', ['sungai kapuas', 'kalimantan barat', 'sungai terpanjang'], '2026', 'general'],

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
  ['13270', 379, 'Perserikatan Bangsa-Bangsa (PBB) dan ASEAN', 'Organisasi kerja sama antarbangsa pasca-1945 (PBB) serta perhimpunan negara-negara Asia Tenggara (ASEAN, 1967) dalam menjaga perdamaian dan pembangunan.', 'Pemula', 'Rendah', ['pbb', 'asean', 'hubungan internasional', 'diplomasi'], '1945–2026', 'general'],
  ['13271', 380, 'Ekonomi Mikro dan Makro', 'Cabang ilmu ekonomi yang menganalisis perilaku rumah tangga-perusahaan (permintaan-penawaran) serta agregat nasional seperti PDB, inflasi, dan pengangguran.', 'Pemula', 'Rendah', ['ekonomi mikro', 'ekonomi makro', 'inflasi', 'pdb'], '2026', 'general'],
  ['13272', 380, 'Bank Sentral, Mata Uang dan Inflasi', 'Peran bank sentral (seperti Bank Indonesia) dalam menjaga stabilitas nilai tukar Rupiah, mengendalikan suku bunga acuan, dan menekan inflasi.', 'Pemula', 'Rendah', ['bank indonesia', 'rupiah', 'inflasi', 'keuangan'], '2026', 'general'],
  ['13273', 381, 'Sistem Hukum Pidana, Perdata dan Hukum Adat Indonesia', 'Perbedaan antara hukum publik pidana, hukum perdata perorangan, serta pengakuan konstitusional terhadap hukum adat yang hidup di masyarakat Indonesia.', 'Pemula', 'Rendah', ['hukum pidana', 'hukum perdata', 'hukum adat', 'indonesia'], '2026', 'general'],
  ['13274', 381, 'Deklarasi Universal Hak Asasi Manusia (1948)', 'Piagam internasional PBB 10 Desember 1948 yang menetapkan standar hak dasar martabat manusia, kesetaraan di depan hukum, dan kebebasan sipil.', 'Pemula', 'Rendah', ['ham', 'hak asasi manusia', 'pbb', '1948'], '1948', 'general'],

  // 382–385: Agama, Filsafat, Bahasa, Sastra
  ['13275', 382, 'Agama-Agama Besar Dunia dan Kerukunan di Indonesia', 'Gambaran historis dan sosial tradisi keagamaan yang diakui dan hidup berdampingan di dunia serta Nusantara, mencakup ajaran etika dan kemanusiaan universal.', 'Pemula', 'Rendah', ['agama dunia', 'islam', 'kristen', 'hindu', 'buddha', 'konghucu'], '2026', 'general'],
  ['13276', 382, 'Mitologi Nusantara dan Mitologi Klasik Dunia', 'Perbandingan kisah mitologi Yunani, Nordik, dan cerita pewayangan serta kosmologi tradisional Nusantara sebagai cerminan nilai budaya kuno.', 'Pemula', 'Rendah', ['mitologi', 'wayang', 'mitologi yunani', 'budaya'], '2026', 'general'],
  ['13277', 383, 'Filsafat Klasik, Logika Formal dan Epistemologi', 'Pengenalan metode berpikir rasional dari filsafat Yunani hingga tradisi ilmu pengetahuan modern, membedakan argumen deduktif, induktif, dan sesat pikir.', 'Pemula', 'Rendah', ['filsafat', 'logika', 'epistemologi', 'aristoteles'], '2026', 'general'],
  ['13278', 383, 'Pancasila sebagai Filsafat Negara Indonesia', 'Kajian filosofis lima sila Pancasila yang dirumuskan para pendiri bangsa sebagai titik temu nilai ketuhanan, kemanusiaan, persatuan, musyawarah, dan keadilan sosial.', 'Pemula', 'Rendah', ['pancasila', 'filsafat indonesia', 'dasar negara'], '1945–2026', 'general'],
  ['13279', 384, 'Bahasa Indonesia: Sejarah, Ejaan dan Peran Pemersatu', 'Perkembangan Bahasa Indonesia dari bahasa Melayu pasar, Sumpah Pemuda 1928, EYD, hingga menjadi bahasa resmi dan bahasa ilmu pengetahuan nasional.', 'Pemula', 'Rendah', ['bahasa indonesia', 'eyd', 'linguistik', 'melayu'], '2026', 'general'],
  ['13280', 384, 'Aksara Nusantara (Pallawa, Hanacaraka, Lontara, Surat Batak)', 'Sejarah evolusi sistem tulisan tradisional Indonesia dari aksara Pallawa India Selatan menjadi aksara Jawa, Sunda, Bali, Bugis-Makassar Lontara, dan Batak.', 'Menengah', 'Rendah', ['aksara jawa', 'lontara', 'pallawa', 'sistem tulisan'], '2026', 'general'],
  ['13281', 385, 'Sastra Indonesia Modern: Chairil Anwar hingga Pramoedya Ananta Toer', 'Jejak sastra Indonesia modern dari Balai Pustaka, Pujangga Baru, puisi Angkatan 45 Chairil Anwar, hingga Tetralogi Buru karya Pramoedya Ananta Toer.', 'Pemula', 'Rendah', ['sastra indonesia', 'chairil anwar', 'pramoedya', 'puisi'], 'Abad ke-20', 'general'],
  ['13282', 385, 'La Galigo dan Hikayat Hang Tuah', 'Karya sastra klasik agung Nusantara: epos Sureq Galigo dari Bugis (salah satu naskah sastra terpanjang di dunia) serta Hikayat Hang Tuah dari tradisi Melayu.', 'Menengah', 'Rendah', ['la galigo', 'hang tuah', 'sastra klasik', 'nusantara'], 'Abad 14–19', 'general'],

  // 386–390: Seni, Arsitektur, Musik, Film, Olahraga, Permainan
  ['13283', 386, 'Batik dan Wayang Kulit Indonesia (Warisan UNESCO)', 'Seni rupa tekstil pewarnaan lilin malam (Batik) dan teater bayangan kulit (Wayang) yang diakui UNESCO sebagai Warisan Budaya Takbenda Kemanusiaan.', 'Pemula', 'Rendah', ['batik', 'wayang kulit', 'unesco', 'seni indonesia'], '2003–2009', 'general'],
  ['13284', 386, 'Arsitektur Vernakular Nusantara (Rumah Gadang, Tongkonan, Joglo)', 'Rekayasa arsitektur tradisional Indonesia yang dirancang adaptif terhadap gempa bumi, iklim tropis lembap, dan struktur sosial adat.', 'Pemula', 'Rendah', ['arsitektur tradisional', 'rumah gadang', 'tongkonan', 'joglo'], '2026', 'general'],
  ['13285', 387, 'Gamelan Jawa-Bali dan Angklung Sunda', 'Ansambel musik tradisional Indonesia berbahan perunggu laras pelog-slendro (Gamelan) serta instrumen bambu goyang bernada diatonis-pentatonis (Angklung).', 'Pemula', 'Rendah', ['gamelan', 'angklung', 'musik tradisional', 'unesco'], '2026', 'general'],
  ['13286', 387, 'Teori Dasar Musik, Notasi Balok dan Akustik', 'Konsep tinggi nada (frekuensi Hz), interval, akor, birama, serta cara instrumen tiup, petik, dan perkusi menghasilkan gelombang suara harmonis.', 'Pemula', 'Rendah', ['teori musik', 'notasi', 'akustik', 'tangga nada'], '2026', 'general'],
  ['13287', 388, 'Sejarah Perfilman Dunia dan Usmar Ismail di Indonesia', 'Perkembangan sinema dari proyektor Lumière Brothers (1895) hingga pelopor film nasional Indonesia Usmar Ismail lewat Darah dan Doa (1950).', 'Pemula', 'Rendah', ['film', 'sejarah perfilman', 'usmar ismail', 'sinematografi'], '1895–2026', 'general'],
  ['13288', 389, 'Bulu Tangkis, Pencak Silat dan Sejarah Olimpiade', 'Cabang olahraga unggulan Indonesia (bulu tangkis dan bela diri pencak silat), aturan main sepak bola internasional, dan tradisi Olimpiade dari Yunani Kuno hingga modern.', 'Pemula', 'Rendah', ['bulu tangkis', 'pencak silat', 'sepak bola', 'olimpiade'], '2026', 'general'],
  ['13289', 390, 'Catur, Go dan Permainan Tradisional Nusantara', 'Aturan dan strategi permainan papan tertua di dunia (Catur dan Weiqi/Go) serta permainan rakyat Indonesia seperti congklak, egrang, dan gobak sodor.', 'Pemula', 'Rendah', ['catur', 'congklak', 'permainan tradisional', 'strategi'], '2026', 'general'],

  // 391–394: Pendidikan, Psikologi, Kedokteran, Farmakologi
  ['13290', 391, 'Pedagogi, Taksonomi Bloom dan Metode Montessori', 'Kerangka pembelajaran modern mulai dari jenjang tujuan kognitif Taksonomi Bloom hingga kemandirian belajar berbasis pengalaman langsung Montessori.', 'Pemula', 'Rendah', ['pendidikan', 'taksonomi bloom', 'montessori', 'pedagogi'], '2026', 'general'],
  ['13291', 392, 'Psikologi Kognitif, Memori dan Perkembangan Manusia', 'Bagaimana otak memproses persepsi, menyimpan ingatan jangka pendek-panjang, serta tahap perkembangan kognitif menurut Jean Piaget.', 'Pemula', 'Rendah', ['psikologi', 'memori', 'piaget', 'kognitif'], '2026', 'general'],
  ['13292', 393, 'Sistem Peredaran Darah, Pernapasan dan Saraf Manusia', 'Anatomi fisiologi organ vital manusia: jantung dan pembuluh darah, paru-paru dan pertukaran O2-CO2, serta otak dan neuron saraf.', 'Pemula', 'Rendah', ['anatomi', 'jantung', 'paru-paru', 'sistem saraf'], '2026', 'general'],
  ['13293', 393, 'Penyakit Tropis dan Metabolik (DBD, Malaria, Tuberkulosis, Diabetes)', 'Mekanisme penularan atau patofisiologi, gejala klinis utama, serta prinsip pencegahan berbasis bukti untuk DBD, malaria, TBC, hipertensi, dan diabetes.', 'Menengah', 'Sedang', ['dbd', 'malaria', 'tuberkulosis', 'diabetes', 'penyakit'], '2026', 'general'],
  ['13294', 394, 'Antibiotik (Penisilin), Vaksinasi dan Vitamin Esensial', 'Penemuan penisilin oleh Alexander Fleming, prinsip kekebalan aktif melalui vaksin, serta peran vitamin A, B, C, D, E, K dan mineral besi-yodium-seng.', 'Pemula', 'Sedang', ['penisilin', 'antibiotik', 'vaksin', 'vitamin', 'nutrisi'], '2026', 'general'],

  // 395: Biologi Sel, Genetika & Evolusi
  ['13295', 395, 'Sel Prokariotik, Sel Eukariotik dan Organel Sel', 'Perbandingan struktur sel tanpa inti sejati (bakteri/archaea) dan sel berinti dengan mitokondria/kloroplas (tumbuhan, hewan, jamur).', 'Pemula', 'Rendah', ['sel', 'eukariotik', 'prokariotik', 'biologi'], '2026', 'general'],
  ['13296', 395, 'DNA, RNA dan Pewarisan Sifat Hukum Mendel', 'Struktur heliks ganda asam deoksiribonukleat (DNA), sintesis protein lewat RNA, serta hukum pewarisan sifat genetik Gregor Mendel.', 'Menengah', 'Rendah', ['dna', 'rna', 'genetika', 'mendel'], '2026', 'general'],
  ['13297', 395, 'Fotosintesis dan Respirasi Seluler', 'Proses biokimia tumbuhan mengubah energi cahaya matahari, CO2, dan air menjadi glukosa dan oksigen, serta pembakaran glukosa menghasilkan ATP.', 'Pemula', 'Rendah', ['fotosintesis', 'respirasi sel', 'klorofil', 'biologi'], '2026', 'general'],

  // 344: Mamalia Kaki Empat Herbivora Indonesia & Dunia 001 — RUSA & CERVIDAE DUNIA!
  ['13298', 344, 'Rusa (Cervidae)', 'Rusa adalah kelompok mamalia herbivora pemamah biak (famili Cervidae, ordo Artiodactyla) yang dicirikan oleh pertumbuhan ranggah bertulang (antler) pada pejantan—berbeda dari tanduk permanen sapi/kambing karena ranggah rusa luruh dan tumbuh ulang setiap tahun. Di Indonesia terdapat tiga spesies asli utama: Rusa Sambar (Rusa unicolor), Rusa Timor (Rusa timorensis), dan Rusa Bawean (Axis kuhlii), sementara di dunia terdapat sekitar 40+ spesies termasuk Rusa Tutul, Rusa Merah, Rusa Kutub (Reindeer), Rusa Ekor Putih, dan Rusa Besar (Moose).', 'Pemula', 'Rendah', ['rusa', 'cervidae', 'ranggah', 'mamalia', 'herbivora', 'mamalia kaki 4', 'rusa indonesia', 'rusa dunia'], '2026', 'general'],
  ['13299', 344, 'Rusa Tutul (Axis axis)', 'Spesies rusa berukuran sedang asli anak benua India dan Sri Lanka dengan bulu cokelat kemerahan berbintik putih permanen sepanjang hidupnya.', 'Pemula', 'Rendah', ['rusa', 'rusa tutul', 'axis axis', 'cervidae', 'chital', 'mamalia kaki 4'], '2026', 'specific', '13298'],
  ['13300', 344, 'Rusa Merah (Cervus elaphus)', 'Salah satu spesies rusa terbesar yang menghuni hutan dan padang rumput Eropa, Asia Barat, hingga Afrika Utara dengan ranggah jantan bercabang lebat.', 'Pemula', 'Rendah', ['rusa', 'rusa merah', 'cervus elaphus', 'cervidae', 'mamalia kaki 4'], '2026', 'specific', '13298'],
  ['13301', 344, 'Rusa Kutub / Reindeer (Rangifer tarandus)', 'Spesies rusa wilayah Arktik dan sub-Arktik Eurasia–Amerika Utara; unik karena baik jantan maupun betina sama-sama menumbuhkan ranggah.', 'Pemula', 'Rendah', ['rusa', 'rusa kutub', 'reindeer', 'caribou', 'rangifer tarandus', 'mamalia kaki 4'], '2026', 'specific', '13298'],
  ['13302', 344, 'Rusa Ekor Putih (Odocoileus virginianus)', 'Rusa lincah asli benua Amerika yang mengangkat ekor putihnya seperti bendera peringatan saat berlari menghindari predator.', 'Pemula', 'Rendah', ['rusa', 'rusa ekor putih', 'odocoileus virginianus', 'cervidae', 'mamalia kaki 4'], '2026', 'specific', '13298'],
  ['13303', 344, 'Rusa Besar / Moose (Alces alces)', 'Anggota terbesar dari keluarga rusa (Cervidae) yang dapat mencapai tinggi bahu 2 meter dengan ranggah jantan berbentuk dayung lebar di hutan boreal belahan bumi utara.', 'Pemula', 'Sedang', ['rusa', 'rusa besar', 'moose', 'elk', 'alces alces', 'cervidae', 'mamalia kaki 4'], '2026', 'specific', '13298'],
  // 396: Zoologi Umum, Taksonomi & Fisiologi Hewan 001
  ['13304', 396, 'Klasifikasi Kerajaan Hewan (Animalia: Vertebrata & Invertebrata)', 'Pembagian sistematik dunia hewan menurut keberadaan tulang belakang (Chordata: Mamalia, Aves, Reptil, Amfibi, Pisces) dan filum invertebrata (Arthropoda, Moluska, Annelida, Cnidaria).', 'Pemula', 'Rendah', ['zoologi', 'animalia', 'vertebrata', 'invertebrata', 'taksonomi'], '2026', 'general'],
  ['13305', 396, 'Adaptasi Trofik Hewan: Herbivora, Karnivora, Omnivora & Insektivora', 'Perbedaan anatomi gigi, paruh, dan saluran pencernaan hewan menurut jenis pakannya: pemamah biak pemakan tumbuhan, predator pemakan daging, pemakan serangga, dan pemakan segala.', 'Pemula', 'Rendah', ['zoologi', 'herbivora', 'karnivora', 'insektivora', 'omnivora'], '2026', 'general'],

  // 397: Mikrobiologi, Bakteri, Virus & Protista
  ['13306', 397, 'Bakteri: Struktur, Peran Ekologis dan Contoh Spesies', 'Mikroorganisme sel tunggal prokariotik (seperti Lactobacillus pada fermentasi dan Rhizobium penambat nitrogen hingga patogen seperti Vibrio cholerae).', 'Pemula', 'Sedang', ['bakteri', 'mikrobiologi', 'probiotik', 'patogen'], '2026', 'general'],
  ['13307', 397, 'Virus dan Mekanisme Replikasi', 'Agen infeksius sub-mikroskopis berisi materi genetik DNA/RNA terbungkus kapsid protein yang hanya bereplikasi di dalam sel inang hidup.', 'Menengah', 'Sedang', ['virus', 'virologi', 'rna', 'imunologi'], '2026', 'general'],
  ['13308', 397, 'Protista dan Archaea Ekstremofil', 'Organisme eukariotik sederhana (Amoeba, Paramecium, alga mikro) serta domain Archaea yang mampu hidup di mata air panas asam dan kawah laut dalam.', 'Menengah', 'Rendah', ['protista', 'archaea', 'amoeba', 'mikrobiologi'], '2026', 'general'],

  // 398–400: Fisika, Kimia, Matematika
  ['13309', 398, 'Hukum Gerak Newton dan Mekanika Klasik', 'Tiga hukum dasar dinamika benda (inersia, F = m·a, aksi-reaksi) dan hukum kekekalan energi mekanik dalam fisika teknik.', 'Pemula', 'Rendah', ['fisika', 'hukum newton', 'mekanika', 'gaya'], '1687', 'general'],
  ['13310', 398, 'Hukum Termodinamika (Energi, Entropi dan Kalor)', 'Empat hukum dasar perpindahan kalor dan kerja mekanik yang mendasari mesin panas, lemari pendingin, dan seluruh proses perubahan energi alam.', 'Menengah', 'Rendah', ['termodinamika', 'entropi', 'kalor', 'fisika'], '2026', 'general'],
  ['13311', 398, 'Elektromagnetisme, Optika dan Spektrum Cahaya', 'Hubungan medan listrik dan magnet menurut persamaan Maxwell, pembiasan cahaya, lensa, serta spektrum dari gelombang radio hingga sinar gamma.', 'Menengah', 'Rendah', ['elektromagnetisme', 'optika', 'cahaya', 'fisika'], '2026', 'general'],
  ['13312', 398, 'Mekanika Kuantum dan Teori Relativitas', 'Dua pilar fisika modern abad ke-20: perilaku diskret partikel subatomik (kuantum) serta keterkaitan ruang-waktu dan gravitasi (relativitas E = mc²).', 'Mahir', 'Rendah', ['kuantum', 'relativitas', 'fisika modern', 'einstein'], '1905–2026', 'general'],
  ['13313', 399, 'Tabel Periodik Unsur Kimia', 'Susunan 118 unsur kimia menurut nomor atom (proton), konfigurasi elektron, dan kemiripan sifat golongan yang dirintis Dmitri Mendeleev (1869).', 'Pemula', 'Rendah', ['tabel periodik', 'unsur kimia', 'mendeleev', 'kimia'], '1869–2026', 'general'],
  ['13314', 399, 'Hidrogen, Oksigen, Karbon dan Air (H2O)', 'Unsur pembangun utama kehidupan dan atmosfer Bumi serta ikatan hidrogen unik yang memberi air sifat pelarut universal.', 'Pemula', 'Rendah', ['hidrogen', 'oksigen', 'karbon', 'air', 'kimia'], '2026', 'general'],
  ['13315', 399, 'Reaksi Redoks, Asam-Basa dan Polimer', 'Mekanisme pertukaran elektron (oksidasi-reduksi) pada baterai dan korosi, skala pH 0–14, serta kimia makromolekul plastik dan selulosa.', 'Menengah', 'Sedang', ['redoks', 'asam basa', 'polimer', 'kimia'], '2026', 'general'],
  ['13316', 400, 'Bilangan Prima, Aritmetika dan Aljabar Linear', 'Sifat bilangan bulat tak terbagi selain 1 dan dirinya sendiri, operasi aljabar, matriks, dan vektor dalam komputasi serta kriptografi.', 'Pemula', 'Rendah', ['matematika', 'bilangan prima', 'aljabar', 'matriks'], '2026', 'general'],
  ['13317', 400, 'Geometri Euklides, Trigonometri dan Teorema Pythagoras', 'Hubungan sudut, segitiga siku-siku (a² + b² = c²), sinus-kosinus-tangen, serta pengukuran luas dan volume bangunan di lapangan.', 'Pemula', 'Rendah', ['geometri', 'trigonometri', 'pythagoras', 'matematika'], '2026', 'general'],
  ['13318', 400, 'Kalkulus Diferensial, Integral dan Statistika Probabilitas', 'Laju perubahan sesaat (turunan), luas di bawah kurva (integral), serta analisis data rata-rata, varians, dan peluang.', 'Menengah', 'Rendah', ['kalkulus', 'statistika', 'probabilitas', 'matematika'], '2026', 'general'],

  // 401–402: Astronomi & Geologi
  ['13319', 401, 'Tata Surya dan Matahari', 'Sistem keplanetan yang berpusat pada bintang Katai Kuning Matahari bersama delapan planet, sabuk asteroid, dan objek trans-Neptunus.', 'Pemula', 'Rendah', ['tata surya', 'matahari', 'astronomi', 'planet'], '2026', 'general'],
  ['13320', 401, 'Delapan Planet Tata Surya (Merkurius hingga Neptunus)', 'Perbandingan empat planet kebumian berbatu (Merkurius, Venus, Bumi, Mars) serta raksasa gas dan es (Jupiter, Saturnus, Uranus, Neptunus).', 'Pemula', 'Rendah', ['planet', 'bumi', 'mars', 'jupiter', 'saturnus', 'astronomi'], '2026', 'specific', '13319'],
  ['13321', 401, 'Bulan, Gerhana dan Pasang Surut Laut', 'Satelit alami tunggal Bumi yang mengendalikan siklus pasang surut samudra serta fenomena gerhana Matahari dan gerhana Bulan.', 'Pemula', 'Rendah', ['bulan', 'gerhana', 'pasang surut', 'astronomi'], '2026', 'general'],
  ['13322', 401, 'Galaksi Bima Sakti, Lubang Hitam dan Teleskop Antariksa', 'Struktur galaksi spiral rumah Tata Surya, sifat gravitasi ekstrem lubang hitam (black hole), dan pengamatan kosmos lewat Hubble & JWST.', 'Menengah', 'Rendah', ['bima sakti', 'lubang hitam', 'galaksi', 'jwst', 'astronomi'], '2026', 'general'],
  ['13323', 402, 'Tektonik Lempeng dan Cincin Api Pasifik Indonesia', 'Pergeseran lempeng Indo-Australia, Eurasia, dan Pasifik yang membentuk rangkaian gunung api aktif serta zona subduksi gempa di Indonesia.', 'Pemula', 'Sedang', ['tektonik lempeng', 'cincin api', 'geologi', 'gempa bumi'], '2026', 'general'],
  ['13324', 402, 'Siklus Batuan, Mineralogi, Oseanografi dan El Niño', 'Terbentuknya batuan beku, sedimen, dan metamorf; sirkulasi arus laut global; serta anomali suhu Pasifik El Niño–La Niña yang memengaruhi musim hujan Indonesia.', 'Menengah', 'Rendah', ['batuan', 'mineral', 'oseanografi', 'el nino', 'iklim'], '2026', 'general'],

  // 403–407: Komputer, Internet, Teknik, Transportasi, Energi
  ['13325', 403, 'Arsitektur Komputer Von Neumann dan Sistem Operasi', 'Organisasi CPU, memori RAM, penyimpanan SSD/HDD, serta peran kernel sistem operasi (Linux, Windows, Android) dalam mengelola proses perangkat.', 'Pemula', 'Rendah', ['komputer', 'cpu', 'sistem operasi', 'linux', 'windows'], '2026', 'general'],
  ['13326', 403, 'Algoritma, Bahasa Pemrograman dan Basis Data SQL', 'Konsep instruksi terstruktur (Python, C, JavaScript), kompleksitas Big-O, struktur data pohon-hash, serta penyimpanan relasional SQL dan IndexedDB.', 'Menengah', 'Rendah', ['algoritma', 'pemrograman', 'sql', 'database', 'python'], '2026', 'general'],
  ['13327', 403, 'Kecerdasan Buatan (AI) dan Pembelajaran Mesin', 'Prinsip kerja jaringan saraf tiruan, model bahasa besar, klasifikasi statistik, serta batasan halusinasi dan kebutuhan verifikasi fakta.', 'Pemula', 'Rendah', ['kecerdasan buatan', 'ai', 'machine learning', 'komputer'], '2026', 'general'],
  ['13328', 404, 'Internet: Protokol TCP/IP, DNS dan HTTP/HTTPS', 'Bagaimana alamat IP, resolusi nama domain DNS, paket TCP, dan enkripsi TLS/HTTPS menghubungkan miliaran perangkat di seluruh dunia.', 'Pemula', 'Rendah', ['internet', 'tcp ip', 'dns', 'http', 'https'], '2026', 'general'],
  ['13329', 404, 'Kriptografi Modern (AES, RSA, SHA-256) dan Keamanan Siber', 'Matematika di balik enkripsi data rahasia, tanda tangan digital, fungsi hash kriptografis SHA-256, dan pertahanan jaringan firewall.', 'Menengah', 'Rendah', ['kriptografi', 'sha-256', 'keamanan siber', 'enkripsi'], '2026', 'general'],
  ['13330', 405, 'Rekayasa Jembatan, Semikonduktor dan Robotika', 'Prinsip struktur jembatan bentang panjang, peran transistor silikon di chip mikroprosesor, serta integrasi sensor-aktuator dalam robotika modern.', 'Menengah', 'Rendah', ['teknik sipil', 'semikonduktor', 'robotika', 'transistor'], '2026', 'general'],
  ['13331', 406, 'Kereta Api, Kendaraan Listrik, Pesawat Terbang dan Perkapalan', 'Fisika gaya angkat aerodinamis sayap pesawat, efisiensi rel baja kereta api, motor traksi kendaraan listrik, dan sistem propulsi kapal laut.', 'Pemula', 'Rendah', ['transportasi', 'pesawat', 'kereta api', 'kendaraan listrik', 'kapal'], '2026', 'general'],
  ['13332', 407, 'Energi Panas Bumi (Geotermal) Indonesia, PLTA dan Nuklir', 'Potensi panas bumi vulkanik Nusantara (~40% cadangan geotermal dunia), turbin hidroelektrik bendungan, fisi nuklir terkendali, dan baterai litium-ion.', 'Pemula', 'Sedang', ['energi panas bumi', 'geotermal', 'plta', 'nuklir', 'baterai'], '2026', 'general'],

  // 408–410: Pertanian Modern, Kuliner, Pariwisata & UNESCO
  ['13333', 408, 'Pertanian Presisi, Akuakultur Modern dan Bank Benih Svalbard', 'Teknologi sensor kelembapan tanah, budidaya perikanan ramah lingkungan, serta brankas benih global Svalbard di Norwegia sebagai cadangan pangan umat manusia.', 'Pemula', 'Rendah', ['pertanian modern', 'svalbard', 'bank benih', 'pangan'], '2026', 'general'],
  ['13334', 409, 'Rendang Minangkabau, Tempe Nusantara dan Sains Memasak', 'Teknik karamelisasi santan dan rempah pengawet alami pada rendang Sumatra Barat serta fermentasi kedelai Rhizopus oligosporus yang menghasilkan tempe.', 'Pemula', 'Rendah', ['rendang', 'tempe', 'kuliner indonesia', 'gastronomi'], '2026', 'general'],
  ['13335', 409, 'Nasi Goreng, Soto, Gudeg dan Kuliner Klasik Dunia (Sushi, Pizza)', 'Keragaman tradisi kuliner Asia hingga Mediterania termasuk sejarah rempah Nusantara yang mengubah jalur perdagangan gastronomi dunia.', 'Pemula', 'Rendah', ['nasi goreng', 'soto', 'kuliner dunia', 'rempah'], '2026', 'general'],
  ['13336', 410, 'Taman Nasional Komodo, Ujung Kulon, Lorentz dan Tanjung Puting', 'Empat taman nasional unggulan Indonesia yang diakui secara internasional sebagai suaka terakhir komodo, badak jawa, ekosistem gletser-tropis Papua, dan orangutan Kalimantan.', 'Pemula', 'Rendah', ['taman nasional', 'komodo', 'ujung kulon', 'lorentz', 'unesco'], '2026', 'general'],
  ['13337', 410, 'Daftar Situs Warisan Dunia UNESCO di Indonesia', 'Ringkasan situs budaya dan alam Indonesia yang masuk daftar UNESCO: Borobudur, Prambanan, Sangiran, Subak Bali, Tambang Ombilin Sawahlunto, Sumbu Filosofis Yogyakarta, Ujung Kulon, Komodo, Lorentz, dan Hutan Hujan Sumatra.', 'Pemula', 'Rendah', ['unesco', 'warisan dunia', 'pariwisata indonesia', 'cagar budaya'], '2024', 'general'],
  ['13338', 410, 'Museum Nasional Indonesia dan Geopark Kaldera Toba', 'Pusat pelestarian artefak sejarah kepulauan di Jakarta serta kawasan taman bumi global UNESCO Danau Toba sebagai pusat edukasi geologi dan budaya.', 'Pemula', 'Rendah', ['museum nasional', 'geopark toba', 'pariwisata', 'museum'], '2026', 'general'],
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
    articleKind?: 'general' | 'specific';
    parentArticleId?: string;
    wikiMeta?: WikiSpeciesMeta;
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
    ([id, , , , , , , dataYear, articleKind, parentArticleId]) =>
      [
        id,
        {
          dataYear,
          articleKind,
          parentArticleId,
        },
      ] as const
  ),
]);
