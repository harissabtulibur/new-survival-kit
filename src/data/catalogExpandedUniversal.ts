import { RawCatalogTuple } from './catalogQ1';
import { ExpandedCatalogEntry } from './catalogExpandedFauna';

const UNIVERSAL_EXPANDED_RAW: ExpandedCatalogEntry[] = [
  // ============================================================================
  // 423: Tokoh Dunia, Ilmuwan & Penemu 002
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
  ['13552', 423, 'Ada Lovelace (1815–1852)', 'Matematikawan Inggris penulis algoritma pertama untuk mesin komputasi mekanis Analytical Engine milik Charles Babbage.', 'Pemula', 'Rendah', ['ada lovelace', 'pemrograman', 'komputer', 'tokoh dunia'], '1815–1852', 'general'],
  ['13553', 423, 'Ibn Sina / Avicenna (980–1037)', 'Filsuf dan tabib Persia penulis ensiklopedia kedokteran Al-Qanun fi al-Tibb (The Canon of Medicine) yang menjadi rujukan medis selama berabad-abad.', 'Pemula', 'Rendah', ['ibn sina', 'avicenna', 'kedokteran', 'tokoh dunia'], '980–1037', 'general'],
  ['13554', 423, 'Tim Berners-Lee (1955–)', 'Ilmuwan komputer Inggris penemu World Wide Web (WWW), protokol HTTP, dan HTML di CERN (1989) yang membuka akses informasi global secara gratis.', 'Pemula', 'Rendah', ['tim berners lee', 'www', 'http', 'internet', 'tokoh dunia'], '1955–', 'general'],

  // ============================================================================
  // 424: Tokoh Nasional & Sejarah Indonesia 002
  // ============================================================================
  ['13555', 424, 'Jenderal Besar Soedirman (1916–1950)', 'Panglima Besar Tentara Nasional Indonesia pertama yang memimpin perang gerilya mempertahankan kemerdekaan meski dalam kondisi sakit paru-paru berat.', 'Pemula', 'Rendah', ['jenderal soedirman', 'pahlawan nasional', 'tni', 'sejarah indonesia'], '1916–1950', 'general'],
  ['13556', 424, 'Sutan Sjahrir (1909–1966)', 'Perdana Menteri pertama Republik Indonesia, pemikir sosialisme demokratis, dan diplomat ulung di panggung Perserikatan Bangsa-Bangsa.', 'Pemula', 'Rendah', ['sutan sjahrir', 'perdana menteri', 'pahlawan nasional', 'indonesia'], '1909–1966', 'general'],
  ['13557', 424, 'B.J. Habibie (1936–2019)', 'Presiden ke-3 Republik Indonesia, ilmuwan dirgantara perumus teori keretakan struktur pesawat (Crack Progression Theory), dan penggagas pesawat N-250.', 'Pemula', 'Rendah', ['habibie', 'presiden indonesia', 'dirgantara', 'tokoh indonesia'], '1936–2019', 'general'],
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
  // 425: Negara, Ibu Kota & Geografi Dunia 002
  // ============================================================================
  ['13567', 425, 'Republik Indonesia (Ibu Kota: Jakarta / IKN Nusantara)', 'Negara kepulauan terbesar di dunia dengan >17.000 pulau di garis khatulistiwa Asia Tenggara, berpenduduk >275 juta jiwa, serta bersemboyan Bhinneka Tunggal Ika.', 'Pemula', 'Rendah', ['indonesia', 'negara', 'asia tenggara', 'geografi dunia'], '2026', 'general'],
  ['13568', 425, 'Jepang (Ibu Kota: Tokyo)', 'Negara kepulauan Asia Timur berjuluk Negeri Matahari Terbit (Honshu, Hokkaido, Kyushu, Shikoku) yang maju di bidang teknologi, kereta cepat, dan mitigasi gempa.', 'Pemula', 'Rendah', ['jepang', 'tokyo', 'asia timur', 'geografi dunia'], '2026', 'general'],
  ['13569', 425, 'India (Ibu Kota: New Delhi)', 'Negara terpadat di dunia di Asia Selatan dengan bentang alam Pegunungan Himalaya, Sungai Gangga-Indus, serta pusat peradaban Lembah Indus kuno.', 'Pemula', 'Rendah', ['india', 'new delhi', 'asia selatan', 'geografi dunia'], '2026', 'general'],
  ['13570', 425, 'Tiongkok / Republik Rakyat Tiongkok (Ibu Kota: Beijing)', 'Negara luas di Asia Timur berpenduduk >1,4 miliar jiwa dengan Sungai Yangtze, Sungai Kuning, Dataran Tinggi Tibet, serta pusat inovasi manufaktur global.', 'Pemula', 'Rendah', ['tiongkok', 'beijing', 'yangtze', 'geografi dunia'], '2026', 'general'],
  ['13571', 425, 'Amerika Serikat (Ibu Kota: Washington, D.C.)', 'Republik federal 50 negara bagian di Amerika Utara membentang dari Samudra Atlantik hingga Pasifik serta Alaska dan Kepulauan Hawaii.', 'Pemula', 'Rendah', ['amerika serikat', 'washington dc', 'geografi dunia'], '2026', 'general'],
  ['13572', 425, 'Brasil (Ibu Kota: Brasília)', 'Negara terbesar di Amerika Selatan dan berbahasa Portugis yang menampung mayoritas Hutan Hujan Amazon—paru-paru keanekaragaman hayati tropis Bumi.', 'Pemula', 'Rendah', ['brasil', 'brasilia', 'amazon', 'geografi dunia'], '2026', 'general'],
  ['13573', 425, 'Mesir (Ibu Kota: Kairo)', 'Negara lintas benua Afrika–Asia (Semenanjung Sinai) berpusat di sepanjang lembah subur Sungai Nil dan rumah peradaban Piramida Giza.', 'Pemula', 'Rendah', ['mesir', 'kairo', 'sungai nil', 'geografi dunia'], '2026', 'general'],
  ['13574', 425, 'Arab Saudi (Ibu Kota: Riyadh)', 'Negara terbesar di Semenanjung Arab yang menaungi dua kota suci umat Islam, Makkah dan Madinah, serta cadangan minyak bumi dan gurun Rub al-Khali.', 'Pemula', 'Rendah', ['arab saudi', 'riyadh', 'makkah', 'geografi dunia'], '2026', 'general'],
  ['13575', 425, 'Australia (Ibu Kota: Canberra)', 'Negara benua di belahan bumi selatan terkenal dengan Great Barrier Reef, pedalaman Outback merah Uluru, dan keunikan fauna marsupial.', 'Pemula', 'Rendah', ['australia', 'canberra', 'oseania', 'geografi dunia'], '2026', 'general'],
  ['13576', 425, 'Malaysia (Ibu Kota: Kuala Lumpur)', 'Negara tetangga serumpun di Asia Tenggara yang terbagi atas Semenanjung Malaya dan Sabah–Sarawak di Pulau Kalimantan.', 'Pemula', 'Rendah', ['malaysia', 'kuala lumpur', 'asean', 'geografi dunia'], '2026', 'general'],
  ['13577', 425, 'Singapura (Negara Kota)', 'Negara pulau kecil di ujung selatan Semenanjung Malaya yang menjadi simpul pelabuhan maritim, keuangan, dan penerbangan utama Asia Tenggara.', 'Pemula', 'Rendah', ['singapura', 'asean', 'geografi dunia'], '2026', 'general'],
  ['13578', 425, 'Thailand (Ibu Kota: Bangkok)', 'Negara di jantung daratan Asia Tenggara (dulu Siam) berpusat di Lembah Sungai Chao Phraya yang menjadi salah satu lumbung beras dunia.', 'Pemula', 'Rendah', ['thailand', 'bangkok', 'asean', 'geografi dunia'], '2026', 'general'],
  ['13579', 425, 'Inggris / Britania Raya (Ibu Kota: London)', 'Negara kepulauan Eropa Barat Laut (England, Skotlandia, Wales, Irlandia Utara) tempat berawalnya Revolusi Industri dan garis Bujur 0° Greenwich.', 'Pemula', 'Rendah', ['inggris', 'britania raya', 'london', 'geografi dunia'], '2026', 'general'],
  ['13580', 425, 'Prancis (Ibu Kota: Paris)', 'Negara Eropa Barat terkenal dengan Pegunungan Alpen, Sungai Seine, pertanian anggur-gandum, serta pusat seni dan sains di Paris.', 'Pemula', 'Rendah', ['prancis', 'paris', 'eropa', 'geografi dunia'], '2026', 'general'],
  ['13581', 425, 'Jerman (Ibu Kota: Berlin)', 'Negara ekonomi terbesar di Eropa Tengah dengan jaringan hutan Black Forest, Sungai Rhine, serta sejarah kuat sains, fisika, dan teknik mesin.', 'Pemula', 'Rendah', ['jerman', 'berlin', 'eropa', 'geografi dunia'], '2026', 'general'],
  ['13582', 425, 'Belanda (Ibu Kota: Amsterdam)', 'Negara dataran rendah Eropa Barat dengan sistem tanggul dan polder pengendali banjir laut yang seperempat wilayahnya berada di bawah permukaan laut.', 'Pemula', 'Rendah', ['belanda', 'amsterdam', 'eropa', 'geografi dunia'], '2026', 'general'],

  // ============================================================================
  // 426: Provinsi, Kota & Bentang Alam Indonesia 002
  // ============================================================================
  ['13583', 426, 'Aceh (Ibu Kota: Banda Aceh)', 'Provinsi paling barat Indonesia di ujung utara Pulau Sumatra berstatus otonomi khusus dengan Taman Nasional Gunung Leuser dan Sabang Titik Nol.', 'Pemula', 'Rendah', ['aceh', 'banda aceh', 'provinsi indonesia', 'sumatra'], '2026', 'general'],
  ['13584', 426, 'Sumatra Utara (Ibu Kota: Medan)', 'Provinsi terbesar ekonominya di Sumatra dengan Danau Toba—danau kaldera vulkanik terbesar di dunia—serta Pegunungan Bukit Barisan.', 'Pemula', 'Rendah', ['sumatra utara', 'medan', 'danau toba', 'provinsi indonesia'], '2026', 'general'],
  ['13585', 426, 'Sumatra Barat (Ibu Kota: Padang)', 'Provinsi tanah kelahiran budaya Minangkabau dengan Ngarai Sianok, Danau Maninjau, Danau Singkarak, dan Kepulauan Mentawai di Samudra Hindia.', 'Pemula', 'Rendah', ['sumatra barat', 'padang', 'minangkabau', 'provinsi indonesia'], '2026', 'general'],
  ['13586', 426, 'Riau & Kepulauan Riau (Pekanbaru & Tanjungpinang)', 'Dua provinsi di pesisir timur Sumatra dan Selat Malaka yang kaya hutan gambut, sungai besar Siak-Kampar-Indragiri, serta ribuan pulau Batam-Bintan-Natuna.', 'Pemula', 'Rendah', ['riau', 'pekanbaru', 'kepulauan riau', 'natuna', 'provinsi indonesia'], '2026', 'general'],
  ['13587', 426, 'Jambi & Sumatra Selatan (Sungai Batanghari & Musi)', 'Provinsi di bagian tengah-selatan Sumatra dengan Candi Muaro Jambi, Gunung Kerinci (tertinggi di Sumatra 3.805 mdpl), serta Jembatan Ampera Palembang.', 'Pemula', 'Rendah', ['jambi', 'sumatra selatan', 'palembang', 'gunung kerinci', 'provinsi indonesia'], '2026', 'general'],
  ['13588', 426, 'Lampung (Ibu Kota: Bandar Lampung)', 'Provinsi gerbang selatan Pulau Sumatra dengan Taman Nasional Way Kambas, Teluk Lampung, Selat Sunda, dan kompleks vulkanik Gunung Anak Krakatau.', 'Pemula', 'Rendah', ['lampung', 'bandar lampung', 'way kambas', 'provinsi indonesia'], '2026', 'general'],
  ['13589', 426, 'DKI Jakarta & Banten', 'Pusat pemerintahan/metropolitan Jakarta di Teluk Jakarta bersebelahan dengan Provinsi Banten yang menaungi Taman Nasional Ujung Kulon dan Selat Sunda.', 'Pemula', 'Rendah', ['jakarta', 'banten', 'ujung kulon', 'provinsi indonesia'], '2026', 'general'],
  ['13590', 426, 'Jawa Barat (Ibu Kota: Bandung)', 'Provinsi berpenduduk terbanyak di Indonesia dengan dataran tinggi vulkanik Parahyangan, Sungai Citarum, serta pegunungan Gede Pangrango dan Ciremai.', 'Pemula', 'Rendah', ['jawa barat', 'bandung', 'parahyangan', 'provinsi indonesia'], '2026', 'general'],
  ['13591', 426, 'Jawa Tengah & DI Yogyakarta', 'Jantung sejarah dan agraris Jawa dengan Dataran Tinggi Dieng, Sungai Bengawan Solo, Candi Borobudur–Prambanan, serta Gunung Merapi dan Slamet.', 'Pemula', 'Rendah', ['jawa tengah', 'semarang', 'yogyakarta', 'merapi', 'provinsi indonesia'], '2026', 'general'],
  ['13592', 426, 'Jawa Timur (Ibu Kota: Surabaya)', 'Provinsi bagian timur Jawa meliputi Pulau Madura, Sungai Brantas, Gunung Semeru (3.676 mdpl), Kaldera Bromo-Tengger, serta Kawah Ijen.', 'Pemula', 'Rendah', ['jawa timur', 'surabaya', 'semeru', 'bromo', 'provinsi indonesia'], '2026', 'general'],
  ['13593', 426, 'Bali (Ibu Kota: Denpasar)', 'Provinsi pulau wisata budaya sekaligus sistem irigasi tradisional Subak (Warisan Dunia UNESCO) dengan Gunung Agung dan Danau Batur.', 'Pemula', 'Rendah', ['bali', 'denpasar', 'subak', 'gunung agung', 'provinsi indonesia'], '2026', 'general'],
  ['13594', 426, 'Nusa Tenggara Barat & Nusa Tenggara Timur', 'Provinsi kepulauan savana timur Bali meliputi Lombok (Gunung Rinjani), Sumbawa (Tambora), Flores (Kelimutu), Sumba, hingga Pulau Komodo.', 'Pemula', 'Rendah', ['ntb', 'ntt', 'rinjani', 'komodo', 'kelimutu', 'provinsi indonesia'], '2026', 'general'],
  ['13595', 426, 'Kalimantan Barat, Tengah, Selatan, Timur & Utara', 'Lima provinsi Indonesia di Pulau Kalimantan dengan Sungai Kapuas (terpanjang di Indonesia), Sungai Mahakam, Tanjung Puting, dan Ibu Kota Nusantara.', 'Pemula', 'Rendah', ['kalimantan', 'kapuas', 'mahakam', 'ikn nusantara', 'provinsi indonesia'], '2026', 'general'],
  ['13596', 426, 'Sulawesi Utara, Tengah, Selatan, Tenggara, Barat & Gorontalo', 'Enam provinsi di Pulau Sulawesi berbentuk huruf K tepat di zona Garis Wallacea dengan Teluk Tomini, Danau Poso-Matano, Karst Maros, dan Taman Laut Bunaken.', 'Pemula', 'Rendah', ['sulawesi', 'makassar', 'manado', 'bunaken', 'provinsi indonesia'], '2026', 'general'],
  ['13597', 426, 'Maluku & Maluku Utara (Kepulauan Rempah)', 'Provinsi kepulauan di Laut Banda dan Halmahera sebagai pusat sejarah cengkih-pala dunia, gugusan Kepulauan Kei-Banda, dan Gunung Gamalama Ternate.', 'Pemula', 'Rendah', ['maluku', 'ambon', 'ternate', 'banda', 'provinsi indonesia'], '2026', 'general'],
  ['13598', 426, 'Enam Provinsi di Tanah Papua (Papua, Papua Barat, Tengah, Pegunungan, Selatan, Barat Daya)', 'Wilayah paling timur Indonesia mencakup Raja Ampat, Teluk Cenderawasih, Lembah Baliem, Taman Nasional Lorentz, dan Puncak Jaya (4.884 mdpl).', 'Pemula', 'Rendah', ['papua', 'raja ampat', 'puncak jaya', 'lorentz', 'provinsi indonesia'], '2026', 'general'],

  // ============================================================================
  // 427: Astronomi, Planet, Bintang & Antariksa 002
  // ============================================================================
  ['13599', 427, 'Merkurius & Venus (Planet Bagian Dalam)', 'Dua planet terdekat dari Matahari: Merkurius tanpa atmosfer berarti bersuhu ekstrem, dan Venus dengan efek rumah kaca pekat CO2 terpanas di Tata Surya.', 'Pemula', 'Rendah', ['merkurius', 'venus', 'planet', 'astronomi'], '2026', 'general'],
  ['13600', 427, 'Bumi & Mars (Planet Layak Huni dan Planet Merah)', 'Perbandingan planet rumah kehidupan berair cair (Bumi) dengan Mars yang berkarat besi oksida, memiliki gunung berapi tertinggi Olympus Mons, dan es kutub.', 'Pemula', 'Rendah', ['bumi', 'mars', 'olympus mons', 'planet', 'astronomi'], '2026', 'general'],
  ['13601', 427, 'Jupiter & Saturnus (Raksasa Gas Tata Surya)', 'Jupiter sebagai planet terbesar dengan Bintik Merah Raksasa dan 4 bulan Galilean, serta Saturnus dengan sistem cincin es spektakuler dan bulan Titan.', 'Pemula', 'Rendah', ['jupiter', 'saturnus', 'raksasa gas', 'astronomi'], '2026', 'general'],
  ['13602', 427, 'Uranus, Neptunus & Sabuk Kuiper (Pluto)', 'Dua raksasa es berwarna biru metana di tepi luar Tata Surya serta wilayah Sabuk Kuiper tempat planet katai Pluto mengorbit.', 'Pemula', 'Rendah', ['uranus', 'neptunus', 'pluto', 'sabuk kuiper', 'astronomi'], '2026', 'general'],
  ['13603', 427, 'Proxima Centauri & Bintang-Bintang Terang (Sirius, Canopus)', 'Sistem bintang terdekat dari Matahari (4,24 tahun cahaya) serta bintang paling terang di langit malam belahan bumi selatan untuk navigasi laut.', 'Pemula', 'Rendah', ['proxima centauri', 'sirius', 'bintang', 'astronomi'], '2026', 'general'],
  ['13604', 427, 'Apollo 11, Stasiun ISS, Voyager 1 & Teleskop James Webb', 'Tonggak penjelajahan ruang angkasa manusia: pendaratan pertama di Bulan (1969), laboratorium orbit ISS, wahana terjauh Voyager 1, dan teleskop inframerah JWST.', 'Pemula', 'Rendah', ['apollo 11', 'iss', 'voyager', 'jwst', 'antariksa'], '1969–2026', 'general'],

  // ============================================================================
  // 428: Kimia Unsur Penting & Tabel Periodik 002
  // ============================================================================
  ['13605', 428, 'Litium (Li) dan Natrium (Na) — Logam Alkali Reaktif', 'Litium sebagai logam paling ringan penggerak baterai isi ulang modern serta natrium pembentuk garam dapur (NaCl) dan pengatur keseimbangan elektrolit tubuh.', 'Pemula', 'Sedang', ['litium', 'natrium', 'logam alkali', 'kimia'], '2026', 'general'],
  ['13606', 428, 'Nitrogen (N) dan Fosfor (P) — Unsur Kesuburan Hayati', 'Nitrogen penyusun 78% atmosfer dan asam amino DNA, bersama fosfor pembentuk molekul energi ATP sel serta tulang dan pupuk pertanian.', 'Pemula', 'Rendah', ['nitrogen', 'fosfor', 'pupuk', 'kimia'], '2026', 'general'],
  ['13607', 428, 'Silikon (Si) dan Kalsium (Ca) — Kerak Bumi & Tulang', 'Silikon sebagai unsur terbanyak kedua di kerak Bumi penyusun pasir kuarsa dan chip semikonduktor, serta kalsium pembentuk tulang, gigi, dan batu kapur.', 'Pemula', 'Rendah', ['silikon', 'kalsium', 'semikonduktor', 'kimia'], '2026', 'general'],
  ['13608', 428, 'Besi (Fe), Tembaga (Cu) dan Aluminium (Al) — Logam Teknik', 'Tiga logam tulang punggung peradaban: besi bahan baja dan hemoglobin darah, tembaga konduktor listrik terbaik, dan aluminium logam ringan antikarat.', 'Pemula', 'Rendah', ['besi', 'tembaga', 'aluminium', 'logam', 'kimia'], '2026', 'general'],
  ['13609', 428, 'Klorin (Cl), Yodium (I) dan Belerang (S)', 'Klorin untuk disinfeksi air bersih dan garam NaCl, yodium esensial pencegah gangguan tiroid, serta belerang vulkanik bahan asam sulfat dan korek api.', 'Pemula', 'Sedang', ['klorin', 'yodium', 'belerang', 'kimia'], '2026', 'general'],
  ['13610', 428, 'Emas (Au), Perak (Ag), Timah (Sn) dan Uranium (U)', 'Logam mulia tahan korosi dan konduktor elektronik presisi, timah solder serta tambang utama Bangka Belitung, hingga uranium bahan bakar fisi nuklir.', 'Menengah', 'Sedang', ['emas', 'perak', 'timah', 'uranium', 'kimia'], '2026', 'general'],

  // ============================================================================
  // 429: Anatomi Manusia, Penyakit & Kesehatan Masyarakat 002
  // ============================================================================
  ['13611', 429, 'Jantung dan Sistem Peredaran Darah Manusia', 'Organ pompa berotot empat ruang yang mengalirkan darah kaya oksigen lewat arteri dan mengembalikannya lewat vena melalui sirkulasi pulmonal dan sistemik.', 'Pemula', 'Rendah', ['jantung', 'peredaran darah', 'anatomi', 'kedokteran'], '2026', 'general'],
  ['13612', 429, 'Otak dan Sistem Saraf Pusat', 'Pusat kendali kesadaran, memori, bahasa, gerak motorik, dan saraf otonom yang tersusun dari ~86 miliar neuron berkomunikasi lewat sinapsis.', 'Pemula', 'Rendah', ['otak', 'neuron', 'sistem saraf', 'anatomi'], '2026', 'general'],
  ['13613', 429, 'Hati (Liver), Ginjal dan Sistem Ekskresi-Detoksifikasi', 'Peran hati memetabolisme nutrisi serta menetralkan racun-obat dan peran sepasang ginjal menyaring ~180 liter filtrat darah per hari melalui nefron.', 'Pemula', 'Rendah', ['hati', 'ginjal', 'nefron', 'anatomi'], '2026', 'general'],
  ['13614', 429, 'Demam Berdarah Dengue (DBD) & Vektor Nyamuk Aedes aegypti', 'Infeksi virus dengue yang ditularkan nyamuk Aedes aegypti di genangan air bersih dengan tanda bahaya kebocoran plasma, penurunan trombosit, serta pencegahan 3M Plus.', 'Pemula', 'Tinggi', ['dbd', 'demam berdarah', 'aedes aegypti', 'penyakit'], '2026', 'general'],
  ['13615', 429, 'Malaria (Plasmodium) & Pengendalian Nyamuk Anopheles', 'Penyakit parasit darah yang ditularkan nyamuk Anopheles betina di wilayah endemis tropis dengan gejala demam menggigil berkala dan penanganan obat antimalaria resmi.', 'Pemula', 'Tinggi', ['malaria', 'plasmodium', 'anopheles', 'penyakit'], '2026', 'general'],
  ['13616', 429, 'Tuberkulosis (TBC) dan Pentingnya Pengobatan Tuntas', 'Infeksi bakteri Mycobacterium tuberculosis yang terutama menyerang paru-paru dan wajib diobati dengan kombinasi antibiotik OAT selama minimal 6 bulan tanpa putus.', 'Pemula', 'Tinggi', ['tbc', 'tuberkulosis', 'paru', 'penyakit'], '2026', 'general'],
  ['13617', 429, 'Diabetes Melitus & Hipertensi (Penyakit Metabolik Kronis)', 'Gangguan regulasi glukosa darah akibat resistensi/kekurangan insulin serta tekanan darah tinggi persisten (>140/90 mmHg) yang dapat dicegah lewat pola makan dan aktivitas fisik.', 'Pemula', 'Sedang', ['diabetes', 'hipertensi', 'penyakit kronis', 'kedokteran'], '2026', 'general'],

  // ============================================================================
  // 430: Ilmu Komputer, Bahasa Pemrograman & Sistem AI 002
  // ============================================================================
  ['13618', 430, 'Python & Ekosistem Sains Data / Otomasi', 'Bahasa pemrograman tingkat tinggi berorientasi keterbacaan kode yang dominan untuk pengolahan data ilmiah, skrip otomasi server, serta pembelajaran mesin.', 'Pemula', 'Rendah', ['python', 'pemrograman', 'sains data', 'ilmu komputer'], '2026', 'general'],
  ['13619', 430, 'JavaScript, TypeScript & Arsitektur Web Modern', 'Bahasa standar eksekusi peramban web bersama TypeScript bertipe statis untuk membangun aplikasi antarmuka interaktif dan backend Node.js.', 'Pemula', 'Rendah', ['javascript', 'typescript', 'web', 'ilmu komputer'], '2026', 'general'],
  ['13620', 430, 'Bahasa C, Rust & Pemrograman Sistem Berkinerja Tinggi', 'Bahasa pemrograman tingkat sistem: C sebagai pondasi kernel Unix/Linux dan sistem tertanam, serta Rust dengan jaminan keamanan memori saat kompilasi.', 'Menengah', 'Rendah', ['bahasa c', 'rust', 'sistem operasi', 'ilmu komputer'], '2026', 'general'],
  ['13621', 430, 'Basis Data Relasional (SQL) dan Indeks B-Tree', 'Model penyimpanan data terstruktur berbasis tabel, relasi kunci asing (foreign key), transaksi ACID, serta pencarian cepat indeks B-Tree.', 'Pemula', 'Rendah', ['sql', 'database', 'b-tree', 'ilmu komputer'], '2026', 'general'],
  ['13622', 430, 'Linux, Git & Manajemen Versi Perangkat Lunak', 'Kernel sistem operasi sumber terbuka yang menggerakkan mayoritas server dan Android bersama sistem kontrol versi terdistribusi Git ciptaan Linus Torvalds.', 'Pemula', 'Rendah', ['linux', 'git', 'open source', 'ilmu komputer'], '2026', 'general'],
  ['13623', 430, 'Machine Learning, Neural Network & Arsitektur Transformer', 'Dasar kecerdasan buatan modern: pembelajaran terawasi/tak terawasi, jaringan saraf tiruan berlapis, dan mekanisme self-attention pada model bahasa.', 'Menengah', 'Rendah', ['machine learning', 'neural network', 'transformer', 'kecerdasan buatan'], '2026', 'general'],

  // ============================================================================
  // 431: Kuliner Khas Provinsi Indonesia 002
  // ============================================================================
  ['13624', 431, 'Rendang Minangkabau (Sumatra Barat)', 'Teknik memasak daging sapi perlahan berjam-jam dalam santan kelapa dan bumbu lengkuas-serai-kunyit hingga kering karamel sehingga awet berhari-hari tanpa kulkas.', 'Pemula', 'Rendah', ['rendang', 'minangkabau', 'kuliner indonesia', 'pengawetan'], '2026', 'general'],
  ['13625', 431, 'Soto Lamongan, Soto Betawi & Ragam Soto Nusantara', 'Hidangan sup rempah berkuah kuning bening hingga bersantan-susu di berbagai daerah Indonesia dengan pelengkap koya udang, emping, dan jeruk nipis.', 'Pemula', 'Rendah', ['soto lamongan', 'soto betawi', 'kuliner indonesia'], '2026', 'general'],
  ['13626', 431, 'Rawon Jawa Timur (Bumbu Keluwak Hitam)', 'Sup daging berkuah hitam pekat khas Jawa Timur yang memanfaatkan biji keluwak terfermentasi aman (Pangium edule) sebagai pewarna dan penyedap gurih alami.', 'Pemula', 'Rendah', ['rawon', 'keluwak', 'jawa timur', 'kuliner indonesia'], '2026', 'general'],
  ['13627', 431, 'Gudeg Yogyakarta (Nangka Muda & Gula Jawa)', 'Masakan nangka muda (gori) rebus lama bersama santan, daun jati pemberi warna cokelat kemerahan, dan gula kelapa berpadu sambal goreng krecek.', 'Pemula', 'Rendah', ['gudeg', 'yogyakarta', 'nangka muda', 'kuliner indonesia'], '2026', 'general'],
  ['13628', 431, 'Pempek Palembang & Kuah Cuko Asam Jawa', 'Olahan ikan gabus atau tenggiri dan tepung sagu khas Sumatra Selatan disajikan dengan cuko gula aren, cabai rawit, bawang putih, dan asam jawa.', 'Pemula', 'Rendah', ['pempek', 'palembang', 'cuko', 'kuliner indonesia'], '2026', 'general'],
  ['13629', 431, 'Coto Makassar & Konro (Sulawesi Selatan)', 'Sup daging dan jeroan kaya rempah kacang tanah sangrai, ketumbar, jintan, serta air cucian beras yang disantap bersama ketupat burasa.', 'Pemula', 'Rendah', ['coto makassar', 'sulawesi selatan', 'kuliner indonesia'], '2026', 'general'],
  ['13630', 431, 'Papeda Maluku-Papua & Ikan Kuah Kuning', 'Bubur pati sagu bertekstur kenyal bening bebas gluten pangan pokok kawasan Indonesia Timur yang dipadukan ikan tongkol/kakap kuah kunyit-kemangi segar.', 'Pemula', 'Rendah', ['papeda', 'sagu', 'papua', 'maluku', 'kuliner indonesia'], '2026', 'general'],
  ['13631', 431, 'Bubur Manado / Tinutuan & Ayam Betutu Bali', 'Dua ikon kuliner Nusantara: bubur sehat kaya labu kuning-bayam-kangkung-kemangi asal Sulawesi Utara dan ayam berbumbu base genep panggang sekam khas Bali.', 'Pemula', 'Rendah', ['tinutuan', 'bubur manado', 'ayam betutu', 'kuliner indonesia'], '2026', 'general'],

  // ============================================================================
  // 432: Taman Nasional & Geopark Indonesia 002
  // ============================================================================
  ['13632', 432, 'Taman Nasional Komodo (NTT)', 'Kawasan konservasi kepulauan Komodo, Rinca, dan Padar yang melindungi habitat alami kadal raksasa Varanus komodoensis sekaligus terumbu karang perairan arus kuat.', 'Pemula', 'Rendah', ['taman nasional komodo', 'ntt', 'unesco', 'konservasi'], '2026', 'general'],
  ['13633', 432, 'Taman Nasional Ujung Kulon (Banten)', 'Suaka alam ujung barat Jawa sekaligus benteng terakhir Badak Jawa bercula satu di dunia beserta hutan hujan dataran rendah dan Pulau Peucang.', 'Pemula', 'Rendah', ['ujung kulon', 'badak jawa', 'banten', 'taman nasional'], '2026', 'general'],
  ['13634', 432, 'Taman Nasional Gunung Leuser & Kerinci Seblat (Sumatra)', 'Bagian Warisan Hutan Hujan Tropis Sumatra tempat hidup bersama empat satwa kunci: orangutan, harimau, badak, dan gajah Sumatra.', 'Pemula', 'Rendah', ['gunung leuser', 'kerinci seblat', 'sumatra', 'taman nasional'], '2026', 'general'],
  ['13635', 432, 'Taman Nasional Tanjung Puting (Kalimantan Tengah)', 'Kawasan hutan rawa gambut dan sungai hitam Sekonyer pusat konservasi serta rehabilitasi orangutan Kalimantan terbesar di Camp Leakey.', 'Pemula', 'Rendah', ['tanjung puting', 'kalimantan tengah', 'orangutan', 'taman nasional'], '2026', 'general'],
  ['13636', 432, 'Taman Nasional Lorentz (Papua)', 'Kawasan lindung terbesar di Asia Tenggara membentang utuh dari gletser abadi Puncak Jaya di Pegunungan Sudirman hingga hutan bakau Laut Arafura.', 'Pemula', 'Rendah', ['taman nasional lorentz', 'papua', 'unesco', 'taman nasional'], '2026', 'general'],
  ['13637', 432, 'Geopark Kaldera Toba, Ciletuh, Rinjani & Maros-Pangkep', 'Jaringan UNESCO Global Geopark Indonesia yang melestarikan sejarah geologi letusan supervolcano Toba, amfiteater batuan purba Ciletuh, kaldera Rinjani, dan menara karst Maros.', 'Pemula', 'Rendah', ['geopark indonesia', 'kaldera toba', 'ciletuh', 'maros pangkep'], '2026', 'general'],

  // ============================================================================
  // 433: Sejarah Kerajaan & Kesultanan Nusantara 002
  // ============================================================================
  ['13638', 433, 'Kerajaan Kutai Martadipura & Tarumanagara (Abad ke-4–5 M)', 'Dua kerajaan Hindu tertua yang terekam lewat prasasti batu beraksara Pallawa di Kalimantan Timur (Prasasti Yupa Raja Mulawarman) dan Jawa Barat (Prasasti Ciaruteun Raja Purnawarman).', 'Pemula', 'Rendah', ['kutai martadipura', 'tarumanagara', 'prasasti yupa', 'sejarah indonesia'], 'Abad ke-4–5 M', 'general'],
  ['13639', 433, 'Kedatuan Sriwijaya (Abad ke-7–13 M)', 'Kerajaan maritim besar berpusat di Palembang Sumatra yang menguasai jalur dagang Selat Malaka dan menjadi pusat pembelajaran bahasa Sanskerta serta agama Buddha Asia.', 'Pemula', 'Rendah', ['sriwijaya', 'palembang', 'kerajaan maritim', 'sejarah indonesia'], '671–1275 M', 'general'],
  ['13640', 433, 'Kerajaan Mataram Kuno (Wangsa Sanjaya & Syailendra)', 'Peradaban agraris Jawa Tengah abad ke-8 hingga ke-10 M yang mewariskan Candi Borobudur, Candi Prambanan, serta Candi Sewu sebelum pusatnya berpindah ke Jawa Timur.', 'Pemula', 'Rendah', ['mataram kuno', 'syailendra', 'borobudur', 'prambanan'], 'Abad ke-8–10 M', 'general'],
  ['13641', 433, 'Kerajaan Singhasari & Sumpah Palapa Majapahit', 'Perkembangan kerajaan besar Jawa Timur dari Ken Arok hingga Kertanegara yang dilanjutkan Raden Wijaya dan Mahapatih Gajah Mada di Majapahit.', 'Pemula', 'Rendah', ['singhasari', 'majapahit', 'gajah mada', 'sejarah indonesia'], '1222–1527 M', 'general'],
  ['13642', 433, 'Kesultanan Samudera Pasai & Kesultanan Aceh Darussalam', 'Kesultanan Islam awal di ujung utara Sumatra yang mencetak mata uang emas dirham serta mencapai puncak kejayaan maritim pada masa Sultan Iskandar Muda.', 'Pemula', 'Rendah', ['samudera pasai', 'kesultanan aceh', 'iskandar muda', 'sejarah indonesia'], '1267–1903 M', 'general'],
  ['13643', 433, 'Kesultanan Demak, Banten & Mataram Islam di Jawa', 'Rangkaian kesultanan pesisir dan pedalaman Jawa yang memadukan perdagangan rempah pelabuhan Sunda Kelapa-Banten, penyebaran Islam Wali Songo, dan agraris Jawa.', 'Pemula', 'Rendah', ['kesultanan demak', 'kesultanan banten', 'mataram islam', 'sejarah indonesia'], 'Abad ke-15–18 M', 'general'],
  ['13644', 433, 'Kesultanan Ternate, Tidore & Gowa-Tallo di Indonesia Timur', 'Pusat kekuatan maritim Kepulauan Rempah Maluku Utara dan Pelabuhan Makassar yang menghubungkan jaringan pelayaran Nusantara hingga Australia utara.', 'Pemula', 'Rendah', ['ternate', 'tidore', 'gowa tallo', 'sejarah indonesia'], 'Abad ke-15–19 M', 'general'],

  // ============================================================================
  // 434: Instrumen Musik Tradisional & Tari Nusantara 002
  // ============================================================================
  ['13645', 434, 'Angklung (Alat Musik Bambu Jawa Barat)', 'Alat musik multitonal bernada ganda dari tabung bambu pilihan yang digetarkan menghasilkan resonansi harmoni kolektif, diakui UNESCO sejak 2010.', 'Pemula', 'Rendah', ['angklung', 'bambu', 'musik tradisional', 'unesco'], '2026', 'general'],
  ['13646', 434, 'Gamelan Jawa & Gamelan Bali (Larasan Slendro-Pelog)', 'Ansambel musik perunggu tradisional berisikan saron, bonang, kendang, kenong, gender, dan gong ageng yang diakui sebagai Warisan Budaya Takbenda UNESCO.', 'Pemula', 'Rendah', ['gamelan', 'slendro', 'pelog', 'musik tradisional'], '2026', 'general'],
  ['13647', 434, 'Sasando Rote (NTT), Kolintang & Sampe Kalimantan', 'Tiga alat musik petik dan pukul Nusantara: harpa daun lontar Sasando dari Pulau Rote, perkusi kayu Kolintang Minahasa, dan kecapi berukir Sampe Dayak.', 'Pemula', 'Rendah', ['sasando', 'kolintang', 'sampe', 'musik tradisional'], '2026', 'general'],
  ['13648', 434, 'Tari Saman Gayo, Tari Kecak Bali & Wayang Kulit', 'Warisan seni pertunjukan kolektif Nusantara: gerakan ritmis sinkron cepat Tari Saman Aceh, paduan suara vokal cak Tari Kecak, dan teater bayangan Wayang Kulit.', 'Pemula', 'Rendah', ['tari saman', 'tari kecak', 'wayang kulit', 'budaya indonesia'], '2026', 'general'],

  // ============================================================================
  // 435: Energi Terbarukan, Kelistrikan & Teknologi Hijau 002
  // ============================================================================
  ['13649', 435, 'Panel Surya Fotovoltaik (Monokristalin & Polikristalin)', 'Sel semikonduktor silikon yang mengonversi foton cahaya matahari langsung menjadi listrik arus searah (DC) tanpa bagian bergerak.', 'Pemula', 'Rendah', ['panel surya', 'fotovoltaik', 'energi terbarukan'], '2026', 'general'],
  ['13650', 435, 'Baterai Litium Besi Fosfat (LiFePO4) untuk Penyimpanan Off-Grid', 'Kimia baterai isi ulang modern berdaya tahan >3.000 siklus pengisian serta stabilitas termal sangat aman untuk sistem surya rumah tangga.', 'Pemula', 'Sedang', ['lifepo4', 'baterai surya', 'off grid', 'energi'], '2026', 'general'],
  ['13651', 435, 'Pembangkit Listrik Tenaga Panas Bumi (PLTP) Indonesia', 'Pemanfaatan uap reservoir geotermal di sabuk gunung api Nusantara (Kamojang, Sarulla, Dieng, Wayang Windu) sebagai energi listrik beban dasar rendah emisi 24 jam.', 'Pemula', 'Rendah', ['panas bumi', 'geotermal', 'pltp', 'energi terbarukan'], '2026', 'general'],
  ['13652', 435, 'Mikrohidro Desa & Biodigester Biogas Rumah Tangga', 'Pembangkitan listrik skala desa dari aliran sungai berdebit stabil (turbin crossflow/pelton) serta produksi gas metana bersih dari limbah organik ternak.', 'Pemula', 'Rendah', ['mikrohidro', 'biogas', 'energi desa', 'energi terbarukan'], '2026', 'general'],

  // ============================================================================
  // 438: Fisika Terapan, Optika & Mekanika Klasik 002
  // ============================================================================
  ['13653', 438, 'Hukum Kekekalan Energi & Usaha Mekanik', 'Prinsip dasar fisika bahwa energi tidak dapat diciptakan atau dimusnahkan melainkan berubah bentuk antara energi kinetik, potensial, kalor, dan listrik.', 'Pemula', 'Rendah', ['kekekalan energi', 'kinetik', 'potensial', 'fisika'], '2026', 'general'],
  ['13654', 438, 'Gelombang Bunyi, Efek Doppler & Akustik Ruang', 'Perambatan getaran mekanis melalui medium udara/air/padat, perubahan frekuensi akibat gerak relatif sumber-pendengar, serta prinsip peredaman gema.', 'Pemula', 'Rendah', ['gelombang bunyi', 'efek doppler', 'akustik', 'fisika'], '2026', 'general'],
  ['13655', 438, 'Pembiasan Cahaya, Hukum Snellius & Cara Kerja Lensa', 'Pembelokan berkas cahaya saat melintasi medium berbeda indeks bias yang menjadi dasar kacamata, kamera, mikroskop, dan teleskop astronomi.', 'Pemula', 'Rendah', ['pembiasan cahaya', 'hukum snellius', 'lensa', 'optika', 'fisika'], '2026', 'general'],
  ['13656', 438, 'Hukum Ohm, Arus Searah (DC) dan Arus Bolak-Balik (AC)', 'Hubungan tegangan, arus, dan hambatan listrik (V = I · R) serta perbandingan sistem DC baterai/panel surya dengan AC jaringan distribusi listrik jarak jauh.', 'Pemula', 'Sedang', ['hukum ohm', 'arus dc', 'arus ac', 'fisika'], '2026', 'general'],

  // ============================================================================
  // 439: Matematika Terapan, Geometri & Teori Bilangan 002
  // ============================================================================
  ['13657', 439, 'Barisan Fibonacci dan Rasio Emas di Alam', 'Barisan bilangan (1, 1, 2, 3, 5, 8, 13...) dengan setiap suku merupakan jumlah dua suku sebelumnya yang muncul alami pada susunan kelopak bunga, nanas, dan cangkang.', 'Pemula', 'Rendah', ['fibonacci', 'rasio emas', 'matematika'], '2026', 'general'],
  ['13658', 439, 'Logaritma, Eksponensial & Skala Desibel / Richter', 'Fungsi invers perpangkatan yang menyederhanakan perhitungan rentang nilai ekstrem pada intensitas suara (desibel), keasaman pH, serta energi gempa.', 'Menengah', 'Rendah', ['logaritma', 'eksponensial', 'skala richter', 'matematika'], '2026', 'general'],
  ['13659', 439, 'Distribusi Normal (Kurva Lonceng) & Deviasi Standar', 'Model probabilitas paling fundamental dalam statistika untuk membaca sebaran data pengukuran alam, kesalahan uji, serta pengendalian mutu.', 'Menengah', 'Rendah', ['distribusi normal', 'statistika', 'deviasi standar', 'matematika'], '2026', 'general'],
  ['13660', 439, 'Teori Graf Euler & Algoritma Jalur Terpendek', 'Cabang matematika diskret tentang simpul (node) dan sisi (edge) berawal dari masalah Tujuh Jembatan Königsberg yang mendasari pemetaan rute GPS dan jaringan internet.', 'Menengah', 'Rendah', ['teori graf', 'euler', 'algoritma rute', 'matematika'], '2026', 'general'],

  // ============================================================================
  // 440: Situs Warisan Dunia UNESCO & Keajaiban Alam 002
  // ============================================================================
  ['13661', 440, 'Candi Borobudur (Magelang, Jawa Tengah)', 'Monumen Buddha Mahayana terbesar di dunia dibangun Dinasti Syailendra abad ke-8–9 M dari jutaan balok batu andesit tanpa semen dengan 2.672 panel relief dan 504 arca.', 'Pemula', 'Rendah', ['borobudur', 'warisan unesco', 'candi', 'jawa tengah'], 'Abad ke-9 M', 'general'],
  ['13662', 440, 'Candi Prambanan (Sleman/Klaten)', 'Kompleks candi Hindu Trimurti terbesar di Indonesia abad ke-9 M dengan menara utama Candi Siwa setinggi 47 meter serta relief kisah Ramayana.', 'Pemula', 'Rendah', ['prambanan', 'warisan unesco', 'candi', 'yogyakarta'], 'Abad ke-9 M', 'general'],
  ['13663', 440, 'Situs Manusia Purba Sangiran (Sragen & Karanganyar)', 'Situs arkeologi-paleontologi paling penting di Asia yang menyimpan lebih dari separuh temuan fosil Homo erectus dunia dari kala Pleistosen.', 'Pemula', 'Rendah', ['sangiran', 'homo erectus', 'warisan unesco', 'arkeologi'], '2026', 'general'],
  ['13664', 440, 'Tambang Batubara Ombilin Sawahlunto & Sumbu Filosofis Yogyakarta', 'Dua situs warisan budaya dunia UNESCO di Indonesia yang merekam integrasi teknik pertambangan-kereta api abad ke-19 di Sumatra Barat dan tata ruang kosmologis Mataram.', 'Pemula', 'Rendah', ['ombilin sawahlunto', 'sumbu filosofis yogyakarta', 'warisan unesco'], '2026', 'general'],
  ['13665', 440, 'Machu Picchu (Peru) dan Petra (Yordania)', 'Dua keajaiban arsitektur kuno dunia: benteng batu Inca bertingkat di puncak Andes dan kota batu Nabatea yang dipahat langsung pada tebing ngarai gurun Yordania.', 'Pemula', 'Rendah', ['machu picchu', 'petra', 'warisan unesco', 'keajaiban dunia'], '2026', 'general'],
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
    articleKind?: 'general' | 'specific';
    parentArticleId?: string;
  }
>(
  UNIVERSAL_EXPANDED_RAW.map(([id, , , , , , , dataYear, articleKind, parentArticleId]) => [
    id,
    { dataYear, articleKind, parentArticleId },
  ])
);
