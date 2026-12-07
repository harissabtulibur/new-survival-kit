import { RawCatalogTuple } from './catalogQ1';
import { ExpandedCatalogEntry } from './catalogExpandedFauna';

export type ExpandedUniversalEntry = [
  ...ExpandedCatalogEntry,
  string?, // 11: optional conceptDefinition
  { label: string; value: string }[]? // 12: optional domainFacts
];

const UNIVERSAL_EXPANDED_RAW: ExpandedUniversalEntry[] = [
  // ============================================================================
  // 423: Tokoh Dunia, Ilmuwan & Penemu 002 (deduplicated vs 371)
  // ============================================================================
  ['13543', 423, 'Archimedes dari Sirakusa (287–212 SM)', 'Matematikawan, fisikawan, dan insinyur Yunani Kuno perumus prinsip gaya apung hidrostatis, tuas mekanik, sekrup air Archimedes, dan pendekatan nilai pi.', 'Pemula', 'Rendah', ['archimedes', 'fisika', 'hidrostatis', 'tokoh dunia'], '287–212 SM', 'general'],
  ['13544', 423, 'Nicolaus Copernicus (1473–1543)', 'Astronom Polandia penulis De revolutionibus orbium coelestium yang merumuskan model heliosentris bahwa Bumi dan planet mengelilingi Matahari.', 'Pemula', 'Rendah', ['copernicus', 'heliosentris', 'astronomi', 'tokoh dunia'], '1473–1543', 'general'],
  ['13545', 423, 'Johannes Kepler (1571–1630)', 'Astronom Jerman penemu tiga hukum gerak planet berbentuk orbit elips yang menjadi landasan teori gravitasi Newton.', 'Menengah', 'Rendah', ['kepler', 'orbit elips', 'astronomi', 'tokoh dunia'], '1571–1630', 'general'],
  ['13546', 423, 'James Clerk Maxwell (1831–1879)', 'Fisikawan Skotlandia perumus empat persamaan elektromagnetisme klasik yang menyatukan kelistrikan, magnetisme, dan cahaya sebagai gelombang elektromagnetik.', 'Menengah', 'Rendah', ['maxwell', 'elektromagnetisme', 'fisika', 'tokoh dunia'], '1831–1879', 'general'],
  ['13547', 423, 'Niels Bohr (1885–1962)', 'Fisikawan Denmark peraih Nobel 1922 pengembang model atom Bohr dan pelopor interpretasi Kopenhagen mekanika kuantum.', 'Menengah', 'Rendah', ['niels bohr', 'atom', 'kuantum', 'tokoh dunia'], '1885–1962', 'general'],
  ['13548', 423, 'Gregor Mendel (1822–1884)', 'Ilmuwan Austria perintis ilmu genetika modern melalui percobaan persilangan tanaman kacang kapri yang melahirkan Hukum Segregasi dan Asortasi Bebas.', 'Pemula', 'Rendah', ['gregor mendel', 'genetika', 'biologi', 'tokoh dunia'], '1822–1884', 'general'],
  ['13549', 423, 'Louis Pasteur (1822–1895)', 'Ahli mikrobiologi Prancis perumus teori kuman penyakit, penemu proses pasteurisasi susu, serta vaksin antraks dan rabies.', 'Pemula', 'Rendah', ['louis pasteur', 'pasteurisasi', 'mikrobiologi', 'tokoh dunia'], '1822–1895', 'general'],
  ['13550', 423, 'Alexander Fleming (1881–1955)', 'Ilmuwan Skotlandia penemu antibiotik pertama di dunia, penisilin (1928), dari jamur Penicillium notatum yang menyelamatkan jutaan nyawa.', 'Pemula', 'Rendah', ['alexander fleming', 'penisilin', 'antibiotik', 'tokoh dunia'], '1881–1955', 'general'],
  ['13551', 423, 'Rosalind Franklin (1920–1958)', 'Ahli kimia-biofisika Inggris yang foto difraksi sinar-X "Photo 51"-nya membuktikan struktur heliks ganda DNA.', 'Pemula', 'Rendah', ['rosalind franklin', 'dna', 'photo 51', 'tokoh dunia'], '1920–1958', 'general'],
  ['13552', 423, 'Grace Hopper (1906–1992)', 'Ilmuwan komputer Amerika Serikat dan perintis kompiler bahasa pemrograman pertama (COBOL) yang mempopulerkan istilah debugging perangkat lunak.', 'Pemula', 'Rendah', ['grace hopper', 'kompiler', 'cobol', 'ilmu komputer', 'tokoh dunia'], '1906–1992', 'general'],
  ['13553', 423, 'Al-Biruni (973–1048)', 'Ilmuwan polimatik Persia abad ke-10–11 yang menghitung jari-jari Bumi dengan akurasi luar biasa menggunakan trigonometri dan menulis kajian mendalam astronomi serta mineralogi.', 'Pemula', 'Rendah', ['al-biruni', 'astronomi', 'geodesi', 'tokoh dunia'], '973–1048', 'general'],
  ['13554', 423, 'Tim Berners-Lee (1955–)', 'Ilmuwan komputer Inggris penemu World Wide Web (WWW), protokol HTTP, dan HTML di CERN (1989) yang membuka akses informasi global secara gratis.', 'Pemula', 'Rendah', ['tim berners lee', 'www', 'http', 'internet', 'tokoh dunia'], '1955–', 'general'],

  // ============================================================================
  // 424: Tokoh Nasional & Sejarah Indonesia 002 (deduplicated vs 372)
  // ============================================================================
  ['13555', 424, 'Dr. Cipto Mangunkusumo (1886–1943)', 'Dokter dan pejuang pergerakan kemerdekaan Indonesia pendiri Indische Partij bersama Douwes Dekker dan Ki Hajar Dewantara yang dikenal lewat dedikasi medis saat wabah pes.', 'Pemula', 'Rendah', ['cipto mangunkusumo', 'indische partij', 'pahlawan nasional', 'sejarah indonesia'], '1886–1943', 'general'],
  ['13556', 424, 'Haji Agus Salim (1884–1954)', 'Diplomat ulung, cendekiawan, dan Menteri Luar Negeri awal Republik Indonesia yang memperjuangkan pengakuan kedaulatan Indonesia di Timur Tengah dan Liga Arab.', 'Pemula', 'Rendah', ['agus salim', 'diplomat indonesia', 'pahlawan nasional', 'indonesia'], '1884–1954', 'general'],
  ['13557', 424, 'H.R. Rasuna Said (1910–1965)', 'Pahlawan nasional perempuan asal Sumatra Barat, orator perjuangan kemerdekaan dari Persatuan Muslimin Indonesia (PERMI), dan anggota Dewan Pertimbangan Agung.', 'Pemula', 'Rendah', ['rasuna said', 'pahlawan nasional', 'sumatra barat', 'tokoh indonesia'], '1910–1965', 'general'],
  ['13558', 424, 'Abdurrahman Wahid / Gus Dur (1940–2009)', 'Presiden ke-4 Republik Indonesia, tokoh pluralisme, pendobrak kebebasan pers, dan pemulih pengakuan hak sipil warga Tionghoa serta masyarakat adat.', 'Pemula', 'Rendah', ['gus dur', 'abdurrahman wahid', 'presiden indonesia', 'pluralisme'], '1940–2009', 'general'],
  ['13559', 424, 'Mohammad Natsir (1908–1993)', 'Perdana Menteri Indonesia kelima penggagas Mosi Integral Natsir (1950) yang menyatukan kembali Republik Indonesia Serikat menjadi NKRI.', 'Pemula', 'Rendah', ['mohammad natsir', 'mosi integral', 'pahlawan nasional'], '1908–1993', 'general'],
  ['13560', 424, 'Sultan Hasanuddin (1631–1670)', 'Sultan Gowa ke-16 berjuluk "Ayam Jantan dari Timur" yang memimpin perlawanan maritim Kerajaan Gowa-Tallo menentang monopoli dagang VOC.', 'Pemula', 'Rendah', ['sultan hasanuddin', 'gowa tallo', 'makassar', 'pahlawan nasional'], '1631–1670', 'general'],
  ['13561', 424, 'Tuanku Imam Bonjol (1772–1864)', 'Pemimpin Perang Padri di Sumatra Barat yang memadukan perjuangan mempertahankan kedaulatan Minangkabau dan benteng Bonjol melawan kolonial Belanda.', 'Pemula', 'Rendah', ['tuanku imam bonjol', 'perang padri', 'minangkabau', 'pahlawan nasional'], '1772–1864', 'general'],
  ['13562', 424, 'Dewi Sartika (1884–1947)', 'Tokoh perintis pendidikan kaum perempuan di Priangan pendiri Sakola Istri (1904) di Bandung yang mengajarkan membaca, menulis, berhitung, dan keterampilan.', 'Pemula', 'Rendah', ['dewi sartika', 'pendidikan perempuan', 'bandung', 'pahlawan nasional'], '1884–1947', 'general'],
  ['13563', 424, 'Sam Ratulangi (1890–1949)', 'Doktor matematika-fisika asal Minahasa, anggota PPKI, dan Gubernur Sulawesi pertama pencetus falsafah "Si Tou Timou Tumou Tou" (manusia hidup untuk memanusiakan orang lain).', 'Pemula', 'Rendah', ['sam ratulangi', 'minahasa', 'sulawesi utara', 'pahlawan nasional'], '1890–1949', 'general'],
  ['13564', 424, 'Frans Kaisiepo (1921–1979)', 'Pahlawan nasional asal Biak Papua penggagas nama "Irian", pemimpin perlawanan integrasi Papua ke NKRI, serta Gubernur Irian Jaya ke-4.', 'Pemula', 'Rendah', ['frans kaisiepo', 'papua', 'biak', 'pahlawan nasional'], '1921–1979', 'general'],
  ['13565', 424, 'Martha Christina Tiahahu (1800–1818)', 'Pejuang perempuan muda asal Nusa Laut Maluku yang bertempur bersama Kapitan Pattimura melawan benteng Belanda di usia 17 tahun.', 'Pemula', 'Rendah', ['martha christina tiahahu', 'maluku', 'pahlawan nasional'], '1800–1818', 'general'],
  ['13566', 424, 'Wage Rudolf Supratman (1903–1938)', 'Komponis dan wartawan pencipta lagu kebangsaan "Indonesia Raya" yang pertama kali diperdengarkan pada Kongres Pemuda II tanggal 28 Oktober 1928.', 'Pemula', 'Rendah', ['wr supratman', 'indonesia raya', 'sumpah pemuda', 'pahlawan nasional'], '1903–1938', 'general'],

  // ============================================================================
  // 425: Negara Berdaulat di Dunia & Ibu Kota 002 (Eropa)
  // ============================================================================
  ['13567', 425, 'Britania Raya', 'Negara kepulauan berdaulat di Eropa Barat Laut (mencakup Inggris, Skotlandia, Wales, dan Irlandia Utara) dengan ibu kota di London dan garis bujur acuan 0° Greenwich.', 'Pemula', 'Rendah', ['britania raya', 'inggris', 'london', 'eropa', 'negara'], '2026', 'specific'],
  ['13568', 425, 'Prancis', 'Negara berdaulat di Eropa Barat dengan ibu kota Paris, membentang dari Selat Inggris hingga Laut Tengah dan Pegunungan Alpen.', 'Pemula', 'Rendah', ['prancis', 'paris', 'eropa', 'negara'], '2026', 'specific'],
  ['13569', 425, 'Jerman', 'Negara federal berdaulat di Eropa Tengah beribu kota Berlin, dialiri Sungai Rhine dan Elbe serta menjadi pusat ekonomi dan riset teknik Eropa.', 'Pemula', 'Rendah', ['jerman', 'berlin', 'eropa', 'negara'], '2026', 'specific'],
  ['13570', 425, 'Belanda', 'Negara dataran rendah di Eropa Barat dengan ibu kota Amsterdam yang terkenal akan rekayasa tanggul dan polder pengendali laut.', 'Pemula', 'Rendah', ['belanda', 'amsterdam', 'eropa', 'negara'], '2026', 'specific'],
  ['13571', 425, 'Italia', 'Negara semenanjung Mediterania di Eropa Selatan dengan ibu kota Roma, rumah Pegunungan Alpen, Apennini, serta pusat sejarah Romawi dan Renaisans.', 'Pemula', 'Rendah', ['italia', 'roma', 'eropa', 'negara'], '2026', 'specific'],
  ['13572', 425, 'Spanyol', 'Negara terbesar di Semenanjung Iberia Eropa Barat Daya dengan ibu kota Madrid, Pegunungan Pirenia, dan garis pantai Atlantik-Mediterania.', 'Pemula', 'Rendah', ['spanyol', 'madrid', 'eropa', 'negara'], '2026', 'specific'],
  ['13573', 425, 'Portugal', 'Negara berdaulat di pesisir barat Semenanjung Iberia menghadap Samudra Atlantik dengan ibu kota Lisabon dan sejarah pelayaran maritim abad ke-15–16.', 'Pemula', 'Rendah', ['portugal', 'lisabon', 'eropa', 'negara'], '2026', 'specific'],
  ['13574', 425, 'Swiss', 'Negara konfederasi netral tak berpantai di jantung Pegunungan Alpen Eropa Tengah dengan kota federal Bern serta pusat organisasi internasional di Jenewa.', 'Pemula', 'Rendah', ['swiss', 'bern', 'jenewa', 'eropa', 'negara'], '2026', 'specific'],
  ['13575', 425, 'Austria', 'Negara federal di Eropa Tengah beribu kota Wina yang membentang di Pegunungan Alpen Timur dan lembah Sungai Donau.', 'Pemula', 'Rendah', ['austria', 'wina', 'eropa', 'negara'], '2026', 'specific'],
  ['13576', 425, 'Belgia', 'Negara federal di Eropa Barat dengan ibu kota Brussels yang menjadi markas utama Uni Eropa dan NATO serta berbatasan dengan Laut Utara.', 'Pemula', 'Rendah', ['belgia', 'brussels', 'eropa', 'negara'], '2026', 'specific'],
  ['13577', 425, 'Swedia', 'Negara Nordik terbesar di Semenanjung Skandinavia beribu kota Stockholm dengan ribuan pulau pesisir, hutan boreal, dan danau glasial.', 'Pemula', 'Rendah', ['swedia', 'stockholm', 'skandinavia', 'eropa', 'negara'], '2026', 'specific'],
  ['13578', 425, 'Norwegia', 'Negara Nordik di sisi barat Semenanjung Skandinavia beribu kota Oslo yang terkenal dengan garis pantai fyord dalam dan perairan Laut Norwegia.', 'Pemula', 'Rendah', ['norwegia', 'oslo', 'fyord', 'eropa', 'negara'], '2026', 'specific'],
  ['13579', 425, 'Denmark', 'Negara kerajaan Nordik di Semenanjung Jutland dan kepulauan Laut Baltik beribu kota Kopenhagen.', 'Pemula', 'Rendah', ['denmark', 'kopenhagen', 'eropa', 'negara'], '2026', 'specific'],
  ['13580', 425, 'Finlandia', 'Negara Nordik di Eropa Utara beribu kota Helsinki yang dijuluki Negeri Seribu Danau serta didominasi hutan taiga boreal.', 'Pemula', 'Rendah', ['finlandia', 'helsinki', 'eropa', 'negara'], '2026', 'specific'],
  ['13581', 425, 'Polandia', 'Negara di Eropa Tengah beribu kota Warsawa yang dialiri Sungai Vistula dan Oder dengan akses ke Laut Baltik serta Pegunungan Tatra.', 'Pemula', 'Rendah', ['polandia', 'warsawa', 'eropa', 'negara'], '2026', 'specific'],
  ['13582', 425, 'Yunani', 'Negara di ujung selatan Semenanjung Balkan dan ribuan pulau Laut Aegea dengan ibu kota Athena yang menjadi tempat lahir peradaban klasik Eropa.', 'Pemula', 'Rendah', ['yunani', 'athena', 'eropa', 'negara'], '2026', 'specific'],

  // ============================================================================
  // 426: Kota, Kabupaten & Wilayah Indonesia 002 (Kota Tunggal)
  // ============================================================================
  ['13583', 426, 'Kota Surabaya', 'Ibu kota Provinsi Jawa Timur dan kota metropolitan terbesar kedua di Indonesia di muara Sungai Brantas-Kalimas dengan pelabuhan maritim Tanjung Perak.', 'Pemula', 'Rendah', ['surabaya', 'jawa timur', 'kota indonesia'], '2026', 'location'],
  ['13584', 426, 'Kota Bandung', 'Ibu kota Provinsi Jawa Barat di cekungan dataran tinggi Parahyangan (~768 mdpl) yang dikenal sebagai kota pendidikan, sejarah Konferensi Asia Afrika 1955, dan riset dirgantara.', 'Pemula', 'Rendah', ['bandung', 'jawa barat', 'kota indonesia'], '2026', 'location'],
  ['13585', 426, 'Kota Medan', 'Ibu kota Provinsi Sumatra Utara dan kota terbesar di Pulau Sumatra yang menjadi simpul perdagangan Selat Malaka melalui Pelabuhan Belawan.', 'Pemula', 'Rendah', ['medan', 'sumatra utara', 'kota indonesia'], '2026', 'location'],
  ['13586', 426, 'Kota Semarang', 'Ibu kota Provinsi Jawa Tengah di pesisir utara Pulau Jawa dengan pelabuhan Tanjung Emas serta kota tua berarsitektur kolonial dan kawasan perbukitan Candi.', 'Pemula', 'Rendah', ['semarang', 'jawa tengah', 'kota indonesia'], '2026', 'location'],
  ['13587', 426, 'Kota Makassar', 'Ibu kota Provinsi Sulawesi Selatan dan gerbang utama Indonesia Timur di pesisir Selat Makassar dengan Pelabuhan Soekarno-Hatta dan sejarah maritim Gowa-Tallo.', 'Pemula', 'Rendah', ['makassar', 'sulawesi selatan', 'kota indonesia'], '2026', 'location'],
  ['13588', 426, 'Kota Palembang', 'Ibu kota Provinsi Sumatra Selatan yang dibelah Sungai Musi dan dihubungkan Jembatan Ampera serta merupakan pusat historis Kedatuan Sriwijaya.', 'Pemula', 'Rendah', ['palembang', 'sumatra selatan', 'sungai musi', 'kota indonesia'], '2026', 'location'],
  ['13589', 426, 'Kota Denpasar', 'Ibu kota Provinsi Bali di bagian selatan Pulau Bali yang menjadi pusat pemerintahan, budaya Hindu Bali, pendidikan, dan transportasi regional.', 'Pemula', 'Rendah', ['denpasar', 'bali', 'kota indonesia'], '2026', 'location'],
  ['13590', 426, 'Kota Yogyakarta', 'Ibu kota Daerah Istimewa Yogyakarta di selatan lereng Gunung Merapi yang dikenal sebagai Kota Pelajar dan pusat pelestarian kebudayaan Keraton Mataram.', 'Pemula', 'Rendah', ['yogyakarta', 'diy', 'kota indonesia'], '2026', 'location'],
  ['13591', 426, 'Kota Balikpapan', 'Kota pelabuhan dan energi di pesisir timur Kalimantan Timur di tepi Teluk Balikpapan yang berfungsi sebagai pintu masuk menuju Ibu Kota Nusantara (IKN).', 'Pemula', 'Rendah', ['balikpapan', 'kalimantan timur', 'kota indonesia'], '2026', 'location'],
  ['13592', 426, 'Kota Banjarmasin', 'Kota Seribu Sungai di Provinsi Kalimantan Selatan yang terletak di delta pertemuan Sungai Barito dan Sungai Martapura dengan pasar terapung tradisional.', 'Pemula', 'Rendah', ['banjarmasin', 'kalimantan selatan', 'sungai barito', 'kota indonesia'], '2026', 'location'],
  ['13593', 426, 'Kota Pontianak', 'Ibu kota Provinsi Kalimantan Barat yang dilalui tepat oleh garis khatulistiwa (0° lintang) pada muara Sungai Kapuas dan Sungai Landak.', 'Pemula', 'Rendah', ['pontianak', 'khatulistiwa', 'kalimantan barat', 'kota indonesia'], '2026', 'location'],
  ['13594', 426, 'Kota Manado', 'Ibu kota Provinsi Sulawesi Utara di Teluk Manado menghadap Taman Laut Nasional Bunaken dengan latar gunung berapi Klabat dan Lokon.', 'Pemula', 'Rendah', ['manado', 'sulawesi utara', 'bunaken', 'kota indonesia'], '2026', 'location'],
  ['13595', 426, 'Kota Padang', 'Ibu kota Provinsi Sumatra Barat di pesisir barat Sumatra menghadap Samudra Hindia dengan pelabuhan Teluk Bayur dan lanskap Bukit Barisan.', 'Pemula', 'Rendah', ['padang', 'sumatra barat', 'kota indonesia'], '2026', 'location'],
  ['13596', 426, 'Kota Pekanbaru', 'Ibu kota Provinsi Riau yang berada di tepi Sungai Siak sebagai pusat niaga, kehutanan berkelanjutan, dan energi wilayah tengah Sumatra.', 'Pemula', 'Rendah', ['pekanbaru', 'riau', 'sungai siak', 'kota indonesia'], '2026', 'location'],
  ['13597', 426, 'Kota Bandar Lampung', 'Ibu kota Provinsi Lampung di ujung selatan Pulau Sumatra yang terletak di Teluk Lampung sebagai gerbang transportasi darat lintas Sumatra–Jawa.', 'Pemula', 'Rendah', ['bandar lampung', 'lampung', 'kota indonesia'], '2026', 'location'],
  ['13598', 426, 'Kota Jayapura', 'Ibu kota Provinsi Papua di pesisir Teluk Yos Sudarso bagian timur laut Pulau Papua yang berbatasan darat langsung dengan negara Papua Nugini.', 'Pemula', 'Rendah', ['jayapura', 'papua', 'kota indonesia'], '2026', 'location'],

  // ============================================================================
  // 427: Astronomi, Planet, Bintang & Antariksa 002 (Planet Individual!)
  // ============================================================================
  ['13599', 427, 'Merkurius', 'Planet terkecil dan terdekat dari Matahari (jarak rata-rata 0,39 SA) tanpa atmosfer berarti, berkawah mirip Bulan, dan bersuhu ekstrem antara -180°C hingga +430°C.', 'Pemula', 'Rendah', ['merkurius', 'planet', 'tata surya', 'astronomi'], '2026', 'specific', '13319'],
  ['13600', 427, 'Venus', 'Planet kedua dari Matahari berukuran hampir sama dengan Bumi, berotasi mundur (retrograde), dan terselubung atmosfer karbon dioksida pekat sehingga suhunya mencapai ~465°C.', 'Pemula', 'Rendah', ['venus', 'planet', 'tata surya', 'astronomi'], '2026', 'specific', '13319'],
  ['13601', 427, 'Mars', 'Planet keempat dari Matahari berjuluk Planet Merah karena debu besi oksida, memiliki dua bulan kecil (Phobos dan Deimos), tudung es kutub, serta gunung api tertinggi Olympus Mons.', 'Pemula', 'Rendah', ['mars', 'planet merah', 'olympus mons', 'astronomi'], '2026', 'specific', '13319'],
  ['13602', 427, 'Jupiter', 'Planet terbesar dalam Tata Surya (raksasa gas hidrogen-helium berdiameter ~139.820 km) yang terkenal dengan badai Bintik Merah Raksasa dan empat bulan Galilean (Io, Europa, Ganymede, Callisto).', 'Pemula', 'Rendah', ['jupiter', 'raksasa gas', 'planet', 'astronomi'], '2026', 'specific', '13319'],
  ['13603', 427, 'Saturnus', 'Planet keenam dan terbesar kedua di Tata Surya yang tersohor berkat sistem cincin es-batuan terluas serta satelit raksasa Titan yang memiliki atmosfer pekat.', 'Pemula', 'Rendah', ['saturnus', 'cincin saturnus', 'titan', 'astronomi'], '2026', 'specific', '13319'],
  ['13604', 427, 'Uranus', 'Planet ketujuh dari Matahari berjenis raksasa es biru kehijauan metana yang memiliki kemiringan sumbu rotasi ekstrem (~98° sehingga tampak menggelinding menyamping).', 'Pemula', 'Rendah', ['uranus', 'raksasa es', 'planet', 'astronomi'], '2026', 'specific', '13319'],

  // ============================================================================
  // 428: Kimia Unsur & Tabel Periodik (Z 41–80) 002 (Unsur Tunggal)
  // ============================================================================
  ['13605', 428, 'Niobium (Nb)', 'Unsur kimia logam transisi abu-abu berkilau dengan nomor atom 41 yang tahan korosi dan dipakai untuk paduan baja pipa gas, superkonduktor MRI, dan mesin roket.', 'Menengah', 'Rendah', ['niobium', 'nb', 'unsur kimia', 'tabel periodik'], '2026', 'specific', '13313'],
  ['13606', 428, 'Molibdenum (Mo)', 'Unsur kimia bernomor atom 42 bertitik leleh sangat tinggi (2.623°C) yang memperkuat baja struktural tahan panas serta menjadi kofaktor enzim biologis pengikat nitrogen.', 'Menengah', 'Rendah', ['molibdenum', 'mo', 'unsur kimia', 'tabel periodik'], '2026', 'specific', '13313'],
  ['13607', 428, 'Paladium (Pd)', 'Unsur logam mulia golongan platina bernomor atom 46 yang mampu menyerap hidrogen hingga 900 kali volumenya dan digunakan sebagai katalis konverter otomotif.', 'Menengah', 'Rendah', ['paladium', 'pd', 'unsur kimia', 'tabel periodik'], '2026', 'specific', '13313'],
  ['13608', 428, 'Perak (Ag)', 'Unsur logam transisi bernomor atom 47 dengan konduktivitas listrik dan termal tertinggi di antara semua unsur logam.', 'Pemula', 'Rendah', ['perak', 'ag', 'unsur kimia', 'tabel periodik'], '2026', 'specific', '13313'],
  ['13609', 428, 'Timah (Sn)', 'Unsur logam pascatransisi bernomor atom 50 bertitik leleh rendah (231,9°C) yang menjadi komponen utama solder elektronika bebas timbal dan perunggu (Sn+Cu).', 'Pemula', 'Rendah', ['timah', 'sn', 'unsur kimia', 'tabel periodik'], '2026', 'specific', '13313'],
  ['13610', 428, 'Emas (Au)', 'Unsur logam mulia bernomor atom 79 berwarna kuning berkilau, sangat tahan karat/oksidasi, dapat ditempa sangat tipis, dan konduktor presisi di mikroelektronika.', 'Pemula', 'Rendah', ['emas', 'au', 'unsur kimia', 'tabel periodik'], '2026', 'specific', '13313'],

  // ============================================================================
  // 429: Anatomi Manusia, Penyakit & Kesehatan Masyarakat 002
  // ============================================================================
  ['13611', 429, 'Jantung Manusia', 'Organ berotot empat ruang (dua serambi dan dua bilik) seukuran kepalan tangan di rongga dada yang memompa darah beroksigen melalui sirkulasi sistemik dan pulmonal.', 'Pemula', 'Rendah', ['jantung', 'kardiovaskular', 'anatomi', 'kedokteran'], '2026', 'general'],
  ['13612', 429, 'Otak Manusia', 'Pusat kendali sistem saraf pusat yang tersusun dari sekitar 86 miliar neuron pengatur kesadaran, memori, bahasa, keseimbangan, dan fungsi otonom tubuh.', 'Pemula', 'Rendah', ['otak', 'neuron', 'sistem saraf', 'anatomi'], '2026', 'general'],
  ['13613', 429, 'Hati (Liver)', 'Organ kelenjar terbesar di rongga perut kanan atas yang menyaring zat sisa metabolisme, memproduksi empedu pencerna lemak, dan menyimpan glikogen.', 'Pemula', 'Rendah', ['hati', 'liver', 'anatomi', 'metabolisme'], '2026', 'general'],
  ['13614', 429, 'Demam Berdarah Dengue (DBD)', 'Penyakit infeksi virus dengue yang ditularkan gigitan nyamuk Aedes aegypti dengan tanda bahaya kebocoran plasma, penurunan trombosit, serta pencegahan 3M Plus.', 'Pemula', 'Tinggi', ['dbd', 'demam berdarah', 'aedes aegypti', 'penyakit'], '2026', 'general'],
  ['13615', 429, 'Malaria', 'Penyakit infeksi parasit Plasmodium (terutama P. falciparum dan P. vivax) yang ditularkan nyamuk Anopheles betina di wilayah endemis tropis dengan gejala demam menggigil berkala.', 'Pemula', 'Tinggi', ['malaria', 'plasmodium', 'anopheles', 'penyakit'], '2026', 'general'],
  ['13616', 429, 'Tuberkulosis (TBC)', 'Infeksi bakteri Mycobacterium tuberculosis menular lewat droplet pernapasan yang terutama menyerang paru-paru dan harus diobati kombinasi antibiotik OAT minimal 6 bulan tuntas.', 'Pemula', 'Tinggi', ['tbc', 'tuberkulosis', 'paru', 'penyakit'], '2026', 'general'],
  ['13617', 429, 'Diabetes Melitus', 'Penyakit metabolik kronis yang ditandai tingginya kadar glukosa darah akibat gangguan produksi hormon insulin pankreas atau resistensi insulin sel tubuh.', 'Pemula', 'Sedang', ['diabetes melitus', 'insulin', 'gula darah', 'penyakit'], '2026', 'general'],

  // ============================================================================
  // 430: Ilmu Komputer, Bahasa Pemrograman & Sistem AI 002
  // ============================================================================
  ['13618', 430, 'Bahasa Pemrograman Python', 'Bahasa pemrograman tingkat tinggi serbaguna dengan sintaks ringkas yang dominan dalam sains data, otomasi server, pembelajaran mesin, dan komputasi ilmiah.', 'Pemula', 'Rendah', ['python', 'pemrograman', 'sains data', 'ilmu komputer'], '2026', 'general'],
  ['13619', 430, 'TypeScript', 'Superset bahasa pemrograman JavaScript yang menambahkan pemeriksaan tipe statis saat kompilasi untuk meningkatkan keandalan aplikasi web berskala besar.', 'Pemula', 'Rendah', ['typescript', 'javascript', 'web', 'ilmu komputer'], '2026', 'general'],
  ['13620', 430, 'Bahasa Pemrograman Rust', 'Bahasa pemrograman tingkat sistem modern yang menjamin keamanan memori dan konkurensi bebas race-condition pada waktu kompilasi tanpa pengumpul sampah (garbage collector).', 'Menengah', 'Rendah', ['rust', 'pemrograman sistem', 'ilmu komputer'], '2026', 'general'],
  ['13621', 430, 'Basis Data Relasional SQL', 'Model penyimpanan data terstruktur berbentuk tabel berelasi dengan kunci primer-asing, transaksi ACID, dan bahasa kueri deklaratif SQL.', 'Pemula', 'Rendah', ['sql', 'database', 'basis data', 'ilmu komputer'], '2026', 'general'],
  ['13622', 430, 'Sistem Kontrol Versi Git', 'Sistem manajemen versi kode sumber terdistribusi ciptaan Linus Torvalds (2005) yang melacak riwayat perubahan, cabang pengembangan, dan kolaborasi luring maupun daring.', 'Pemula', 'Rendah', ['git', 'kontrol versi', 'open source', 'ilmu komputer'], '2005–2026', 'general'],
  ['13623', 430, 'Arsitektur Transformer (AI)', 'Arsitektur jaringan saraf tiruan berbasis mekanisme self-attention (2017) yang memungkinkan pemrosesan paralel konteks panjang pada model bahasa dan penglihatan komputer.', 'Menengah', 'Rendah', ['transformer', 'neural network', 'kecerdasan buatan'], '2017–2026', 'general'],

  // ============================================================================
  // 431: Kuliner Khas Provinsi Indonesia 002
  // ============================================================================
  ['13624', 431, 'Rendang Minangkabau', 'Masakan daging khas Sumatra Barat yang dimasak perlahan dalam santan dan rempah serai-lengkuas-kunyit hingga karamel kering dan dapat bertahan alami berminggu-minggu.', 'Pemula', 'Rendah', ['rendang', 'minangkabau', 'sumatra barat', 'kuliner indonesia'], '2026', 'general'],
  ['13625', 431, 'Soto Lamongan', 'Sup ayam berkuah kuning bening berempah kunyit-kemiri-serai asal Lamongan Jawa Timur yang khas disajikan dengan taburan serbuk koya gurih dari kerupuk udang dan bawang goreng.', 'Pemula', 'Rendah', ['soto lamongan', 'koya', 'jawa timur', 'kuliner indonesia'], '2026', 'general'],
  ['13626', 431, 'Rawon Jawa Timur', 'Sup daging sapi berkuah hitam pekat khas Jawa Timur yang memanfaatkan biji keluwak (Pangium edule) terfermentasi aman sebagai pewarna dan penyedap gurih alami.', 'Pemula', 'Rendah', ['rawon', 'keluwak', 'jawa timur', 'kuliner indonesia'], '2026', 'general'],
  ['13627', 431, 'Gudeg Yogyakarta', 'Masakan nangka muda (gori) rebus perlahan bersama santan, daun jati pemberi warna cokelat kemerahan, dan gula kelapa berpadu sambal goreng krecek serta opor.', 'Pemula', 'Rendah', ['gudeg', 'yogyakarta', 'nangka muda', 'kuliner indonesia'], '2026', 'general'],
  ['13628', 431, 'Pempek Palembang', 'Olahan daging ikan gabus atau tenggiri dan tepung sagu asal Sumatra Selatan yang disajikan bersama kuah cuko gula aren, cabai rawit, bawang putih, dan asam jawa.', 'Pemula', 'Rendah', ['pempek', 'palembang', 'cuko', 'kuliner indonesia'], '2026', 'general'],
  ['13629', 431, 'Coto Makassar', 'Sup daging sapi dan rempah sangrai (ketumbar, jintan, kacang tanah) khas Sulawesi Selatan dengan kuah kental berkaldu air tajin yang disantap bersama ketupat burasa.', 'Pemula', 'Rendah', ['coto makassar', 'sulawesi selatan', 'kuliner indonesia'], '2026', 'general'],
  ['13630', 431, 'Papeda Papua dan Maluku', 'Bubur pati sagu (Metroxylon sagu) bertekstur kenyal bening bebas gluten pangan pokok masyarakat Indonesia Timur yang dipadukan ikan kuah kuning berbumbu kunyit-kemangi.', 'Pemula', 'Rendah', ['papeda', 'sagu', 'papua', 'maluku', 'kuliner indonesia'], '2026', 'general'],
  ['13631', 431, 'Tinutuan (Bubur Manado)', 'Bubur beras campur sayuran khas Sulawesi Utara berisi labu kuning, ubi jalar, jagung manis, kangkung, bayam, daun gedi, serta kemangi.', 'Pemula', 'Rendah', ['tinutuan', 'bubur manado', 'sulawesi utara', 'kuliner indonesia'], '2026', 'general'],

  // ============================================================================
  // 432: Taman Nasional & Geopark Indonesia 002
  // ============================================================================
  ['13632', 432, 'Taman Nasional Komodo', 'Kawasan konservasi kepulauan Komodo, Rinca, dan Padar di Nusa Tenggara Timur yang melindungi kadal raksasa Varanus komodoensis dan terumbu karang arus kuat.', 'Pemula', 'Rendah', ['taman nasional komodo', 'ntt', 'unesco', 'konservasi'], '2026', 'location', '13336'],
  ['13633', 432, 'Taman Nasional Ujung Kulon', 'Suaka alam ujung barat Pulau Jawa di Provinsi Banten sekaligus benteng terakhir Badak Jawa bercula satu (Rhinoceros sondaicus) di dunia.', 'Pemula', 'Rendah', ['ujung kulon', 'badak jawa', 'banten', 'taman nasional'], '2026', 'location', '13336'],
  ['13634', 432, 'Taman Nasional Gunung Leuser', 'Kawasan hutan hujan tropis pegunungan Aceh–Sumatra Utara tempat hidup bersama empat satwa kunci Sumatra: orangutan, harimau, badak, dan gajah Sumatra.', 'Pemula', 'Rendah', ['gunung leuser', 'aceh', 'sumatra', 'taman nasional'], '2026', 'location', '13336'],
  ['13635', 432, 'Taman Nasional Tanjung Puting', 'Kawasan hutan rawa gambut dan sungai hitam Sekonyer di Kalimantan Tengah yang menjadi pusat konservasi dan rehabilitasi orangutan Kalimantan di Camp Leakey.', 'Pemula', 'Rendah', ['tanjung puting', 'kalimantan tengah', 'orangutan', 'taman nasional'], '2026', 'location', '13336'],
  ['13636', 432, 'Taman Nasional Lorentz', 'Kawasan lindung terbesar di Asia Tenggara di Papua Tengah–Pegunungan yang membentang utuh dari gletser Puncak Jaya hingga hutan bakau Laut Arafura.', 'Pemula', 'Rendah', ['taman nasional lorentz', 'papua', 'unesco', 'taman nasional'], '2026', 'location', '13336'],
  ['13637', 432, 'Geopark Kaldera Toba (UNESCO)', 'Taman Bumi Global UNESCO di Sumatra Utara yang melestarikan kaldera supervulkan letusan ~74.000 tahun lalu, pulau Samosir, serta budaya Batak.', 'Pemula', 'Rendah', ['geopark kaldera toba', 'danau toba', 'unesco', 'sumatra utara'], '2026', 'location'],

  // ============================================================================
  // 433: Sejarah Kerajaan & Kesultanan Nusantara 002 (deduplicated vs 376)
  // ============================================================================
  ['13638', 433, 'Kerajaan Tarumanagara (Abad ke-4–7 M)', 'Kerajaan Hindu tertua kedua di Nusantara yang berpusat di Jawa Barat dengan bukti Prasasti Ciaruteun, Tugu, dan Kebon Kopi dari masa Raja Purnawarman.', 'Pemula', 'Rendah', ['tarumanagara', 'purnawarman', 'prasasti tugu', 'sejarah indonesia'], 'Abad ke-4–7 M', 'history'],
  ['13639', 433, 'Kerajaan Singhasari (1222–1292 M)', 'Kerajaan besar Jawa Timur yang didirikan Ken Arok dan mencapai puncak ekspansi maritim Pamalayu pada masa Raja Kertanegara sebelum lahirnya Majapahit.', 'Pemula', 'Rendah', ['singhasari', 'kertanegara', 'ken arok', 'sejarah indonesia'], '1222–1292 M', 'history'],
  ['13640', 433, 'Kerajaan Mataram Kuno (Medang)', 'Peradaban agraris Jawa Tengah abad ke-8 hingga ke-10 M (Wangsa Sanjaya dan Syailendra) yang mewariskan Candi Borobudur, Prambanan, dan Sewu.', 'Pemula', 'Rendah', ['mataram kuno', 'syailendra', 'sanjaya', 'sejarah indonesia'], 'Abad ke-8–10 M', 'history'],
  ['13641', 433, 'Kerajaan Pajajaran (Sunda)', 'Kerajaan Hindu di tatar Sunda berpusat di Pakuan Pajajaran (Bogor) yang terkenal dengan kemakmuran pelabuhan Sunda Kelapa serta kepemimpinan Prabu Siliwangi.', 'Pemula', 'Rendah', ['pajajaran', 'kerajaan sunda', 'prabu siliwangi', 'sejarah indonesia'], 'Abad ke-10–16 M', 'history'],
  ['13642', 433, 'Kesultanan Aceh Darussalam', 'Kesultanan maritim Islam berpengaruh di ujung utara Sumatra yang mencapai masa keemasan perdagangan lada dan armada laut di bawah Sultan Iskandar Muda (1607–1636).', 'Pemula', 'Rendah', ['kesultanan aceh', 'iskandar muda', 'aceh', 'sejarah indonesia'], '1496–1903 M', 'history'],
  ['13643', 433, 'Kesultanan Demak', 'Kesultanan Islam pertama di Pulau Jawa (berdiri akhir abad ke-15 M) di pesisir utara Jawa Tengah yang didirikan Raden Patah dengan Masjid Agung Demak.', 'Pemula', 'Rendah', ['kesultanan demak', 'raden patah', 'jawa tengah', 'sejarah indonesia'], 'Abad ke-15–16 M', 'history'],
  ['13644', 433, 'Kesultanan Ternate', 'Kesultanan maritim terkemuka di Kepulauan Maluku Utara penghasil cengkih dunia yang mencapai kejayaan pada masa Sultan Babullah melawan monopoli Portugis.', 'Pemula', 'Rendah', ['kesultanan ternate', 'maluku utara', 'babullah', 'sejarah indonesia'], '1257–sekarang', 'history'],

  // ============================================================================
  // 434: Instrumen Musik Tradisional & Tari Nusantara 002
  // ============================================================================
  ['13645', 434, 'Angklung (Alat Musik Bambu Jawa Barat)', 'Alat musik multitonal bernada ganda dari tabung bambu pilihan yang digetarkan menghasilkan resonansi harmoni kolektif, diakui UNESCO sejak 2010.', 'Pemula', 'Rendah', ['angklung', 'bambu', 'musik tradisional', 'unesco'], '2026', 'general'],
  ['13646', 434, 'Gamelan Bali (Gong Kebyar)', 'Ansambel musik perunggu khas Bali yang dikenal dengan perubahan tempo dinamis mendadak, teknik pukulan kotekan berkecepatan tinggi, dan fungsi adat-ritual.', 'Pemula', 'Rendah', ['gamelan bali', 'gong kebyar', 'musik tradisional', 'bali'], '2026', 'general'],
  ['13647', 434, 'Sasando Rote (NTT)', 'Instrumen musik petik tradisional asal Pulau Rote Nusa Tenggara Timur yang menggunakan daun lontar kering berbentuk kipas sebagai wadah resonator dawai.', 'Pemula', 'Rendah', ['sasando', 'pulau rote', 'ntt', 'musik tradisional'], '2026', 'general'],
  ['13648', 434, 'Tari Saman (Aceh)', 'Seni tari tradisional masyarakat Gayo Aceh yang menonjolkan keserempakan gerakan tepuk dada-tangan cepat berpola geometris berpadu syair nasihat, diakui UNESCO pada 2011.', 'Pemula', 'Rendah', ['tari saman', 'gayo', 'aceh', 'unesco', 'budaya indonesia'], '2026', 'general'],

  // ============================================================================
  // 435: Energi Terbarukan, Kelistrikan & Teknologi Hijau 002
  // ============================================================================
  ['13649', 435, 'Panel Surya Fotovoltaik', 'Perangkat semikonduktor silikon (monokristalin/polikristalin) yang mengonversi energi foton cahaya matahari langsung menjadi listrik arus searah (DC).', 'Pemula', 'Rendah', ['panel surya', 'fotovoltaik', 'energi terbarukan'], '2026', 'general'],
  ['13650', 435, 'Baterai Litium Besi Fosfat (LiFePO4)', 'Kimia baterai isi ulang modern berdaya tahan lebih dari 3.000 siklus pengisian serta stabilitas termal tinggi untuk sistem surya off-grid.', 'Pemula', 'Sedang', ['lifepo4', 'baterai surya', 'off grid', 'energi'], '2026', 'general'],
  ['13651', 435, 'Pembangkit Listrik Tenaga Panas Bumi (PLTP)', 'Pembangkit yang memanfaatkan uap reservoir vulkanik bawah permukaan Bumi (seperti di Kamojang, Sarulla, dan Dieng) sebagai listrik beban dasar 24 jam.', 'Pemula', 'Rendah', ['pltp', 'geotermal', 'energi terbarukan'], '2026', 'general'],
  ['13652', 435, 'Pembangkit Listrik Tenaga Mikrohidro (PLTMH)', 'Sistem pembangkit listrik skala komunitas berdaya hingga 100 kW yang memanfaatkan aliran sungai berdebit stabil dan beda ketinggian air memutar turbin.', 'Pemula', 'Rendah', ['mikrohidro', 'pltmh', 'energi desa', 'energi terbarukan'], '2026', 'general'],

  // ============================================================================
  // 438: Fisika Terapan, Optika & Mekanika Klasik 002
  // ============================================================================
  ['13653', 438, 'Hukum Kekekalan Energi', 'Hukum fundamental fisika bahwa total energi dalam sistem tertutup selalu tetap; energi hanya berubah bentuk antara kinetik, potensial, termal, kimia, dan listrik.', 'Pemula', 'Rendah', ['kekekalan energi', 'kinetik', 'potensial', 'fisika'], '2026', 'general'],
  ['13654', 438, 'Efek Doppler', 'Perubahan frekuensi gelombang suara atau elektromagnetik yang diterima pengamat akibat gerak relatif antara sumber gelombang dan pengamat.', 'Pemula', 'Rendah', ['efek doppler', 'gelombang bunyi', 'fisika'], '2026', 'general'],
  ['13655', 438, 'Hukum Snellius dan Pembiasan Cahaya', 'Rumus n1·sin(θ1) = n2·sin(θ2) yang menjelaskan pembelokan berkas cahaya saat melintasi dua medium berbeda indeks bias, menjadi dasar rancangan lensa.', 'Pemula', 'Rendah', ['pembiasan cahaya', 'hukum snellius', 'lensa', 'optika', 'fisika'], '2026', 'general'],
  ['13656', 438, 'Hukum Ohm', 'Hubungan linear antara tegangan listrik (V), kuat arus (I), dan hambatan penghantar (R) dalam rangkaian listrik (V = I · R) yang dirumuskan Georg Simon Ohm pada 1827.', 'Pemula', 'Sedang', ['hukum ohm', 'listrik', 'volt', 'ampere', 'fisika'], '1827', 'general'],

  // ============================================================================
  // 439: Matematika Terapan, Geometri & Teori Bilangan 002
  // ============================================================================
  ['13657', 439, 'Barisan Fibonacci', 'Barisan bilangan (1, 1, 2, 3, 5, 8, 13...) di mana setiap suku adalah jumlah dua suku sebelumnya yang muncul pada pola spiral filotaksis tumbuhan.', 'Pemula', 'Rendah', ['fibonacci', 'rasio emas', 'matematika'], '2026', 'general'],
  ['13658', 439, 'Logaritma', 'Fungsi invers dari eksponensial yang menyederhanakan rentang besaran sangat lebar seperti skala pH, intensitas bunyi desibel, dan energi gempa.', 'Menengah', 'Rendah', ['logaritma', 'eksponensial', 'matematika'], '2026', 'general'],
  ['13659', 439, 'Distribusi Normal (Kurva Lonceng)', 'Distribusi probabilitas kontinu simetris yang ditentukan rata-rata dan deviasi standar serta mendasari inferensi statistika alam dan pengukuran.', 'Menengah', 'Rendah', ['distribusi normal', 'statistika', 'deviasi standar', 'matematika'], '2026', 'general'],
  ['13660', 439, 'Teori Graf Euler', 'Cabang matematika diskret tentang simpul (node) dan sisi (edge) berawal dari persoalan Tujuh Jembatan Königsberg oleh Leonhard Euler (1736).', 'Menengah', 'Rendah', ['teori graf', 'euler', 'algoritma rute', 'matematika'], '1736', 'general'],

  // ============================================================================
  // 440: Situs Warisan Dunia UNESCO & Keajaiban Alam (deduplicated vs 377)
  // ============================================================================
  ['13661', 440, 'Sistem Irigasi Subak Bali', 'Lanskap budaya manajemen air sawah terasering berbasis organisasi petani tradisional Bali (Tri Hita Karana) yang diakui UNESCO sebagai Warisan Dunia sejak 2012.', 'Pemula', 'Rendah', ['subak bali', 'warisan unesco', 'irigasi tradisional', 'bali'], '2012–2026', 'location'],
  ['13662', 440, 'Tambang Batubara Ombilin Sawahlunto', 'Situs warisan industri pertambangan batubara terintegrasi rel kereta api pegunungan dan pelabuhan abad ke-19 di Sumatra Barat (UNESCO 2019).', 'Pemula', 'Rendah', ['ombilin sawahlunto', 'warisan unesco', 'sumatra barat'], '2019–2026', 'location'],
  ['13663', 440, 'Sumbu Filosofis Yogyakarta', 'Tata ruang kota bersejarah sepanjang 6 km yang menghubungkan Panggung Krapyak, Keraton Yogyakarta, hingga Tugu Golong-Gilig (Warisan Dunia UNESCO 2023).', 'Pemula', 'Rendah', ['sumbu filosofis yogyakarta', 'warisan unesco', 'keraton yogyakarta'], '2023–2026', 'location'],
  ['13664', 440, 'Petra (Kota Batu Yordania)', 'Kota kuno Kerajaan Nabatea abad ke-4 SM yang dipahat langsung pada tebing batu pasir merah muda di ngarai Siq Yordania.', 'Pemula', 'Rendah', ['petra', 'yordania', 'warisan unesco', 'arkeologi'], 'Abad ke-4 SM', 'location'],
  ['13665', 440, 'Taj Mahal (Agra, India)', 'Mausoleum marmer putih Mughal yang dibangun pada 1632–1653 di tepi Sungai Yamuna Agra dan menjadi salah satu mahakarya arsitektur dunia UNESCO.', 'Pemula', 'Rendah', ['taj mahal', 'india', 'warisan unesco', 'arsitektur'], '1653', 'location'],
];

export const CATALOG_EXPANDED_UNIVERSAL: RawCatalogTuple[] = UNIVERSAL_EXPANDED_RAW.map(
  ([id, catId, title, summary, diff, risk, keywords]) => [
    id,
    catId,
    title,
    summary,
    diff,
    risk,
    keywords,
  ]
);

export const EXPANDED_UNIVERSAL_EXTRAS = new Map<
  string,
  {
    dataYear?: string;
    articleKind?: 'general' | 'specific' | 'list' | 'history' | 'location' | 'humanities';
    parentArticleId?: string;
    conceptDefinition?: string;
    domainFacts?: { label: string; value: string }[];
  }
>(
  UNIVERSAL_EXPANDED_RAW.map(([id, , , , , , , dataYear, articleKind, parentArticleId, , conceptDefinition, domainFacts]) => [
    id,
    { dataYear, articleKind, parentArticleId, conceptDefinition, domainFacts },
  ])
);
