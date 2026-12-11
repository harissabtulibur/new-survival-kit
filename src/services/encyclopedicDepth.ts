import { ArticleCatalogItem, CategoryMeta } from '../types/survival';
import type { ArticleClassificationResult } from './classificationAudit';

export interface CuratedFigureHistory {
  eraHistory: string;
  discoveriesAndWorks: string;
  legacyNote: string;
}

export interface CuratedCountryHistory {
  historyAndFormation: string;
  geographyAndSociety: string;
}

const CURATED_WHO_IS_HISTORY: Record<string, CuratedFigureHistory> = {
  'soekarno': {
    eraHistory:
      'Lahir di Surabaya pada 6 Juni 1901 pada masa Politik Etis Hindia Belanda, Soekarno menempuh pendidikan teknik sipil di Technische Hoogeschool te Bandoeng (kini ITB). Ia mendirikan Algemeene Studieclub dan Partai Nasional Indonesia (1927), berulang kali dipenjara dan diasingkan ke Ende serta Bengkulu karena pidato pembelaan terkenal "Indonesia Menggugat" (1930). Pada 1 Juni 1945 ia merumuskan gagasan dasar negara Pancasila dalam sidang BPUPKI, dan bersama Mohammad Hatta memproklamasikan kemerdekaan Indonesia pada 17 Agustus 1945.',
    discoveriesAndWorks:
      'Gagasan dan karya kenegaraannya mencakup konsep Pancasila sebagai pemersatu bangsa majemuk, Marhaenisme untuk pemberdayaan rakyat kecil, penyelenggaraan Konferensi Asia-Afrika Bandung 1955 yang melahirkan Dasasila Bandung, serta pembangunan infrastruktur simbolik nasional dan konsolidasi wilayah NKRI hingga pembebasan Irian Barat.',
    legacyNote:
      'Ditetapkan sebagai Proklamator dan Pahlawan Nasional Indonesia; pemikirannya tentang kemandirian bangsa ("Trisakti": berdaulat secara politik, berdikari secara ekonomi, berkepribadian dalam kebudayaan) terus dikaji dalam sejarah tata negara.',
  },
  'mohammad hatta': {
    eraHistory:
      'Lahir di Bukittinggi pada 12 Agustus 1902, Mohammad Hatta menempuh studi ekonomi di Handels Hoogeschool Rotterdam (Belanda) dan memimpin Perhimpunan Indonesia untuk memperjuangkan kemerdekaan lewat diplomasi internasional dan tulisan kritis. Ia turut dibuang ke Boven Digoel dan Banda Neira sebelum bersama Soekarno memproklamasikan kemerdekaan RI serta menjabat Wakil Presiden pertama sekaligus Perdana Menteri selama masa Revolusi Fisik 1945–1949.',
    discoveriesAndWorks:
      'Karya dan terobosannya mencakup perumusan Pasal 33 UUD 1945 tentang ekonomi kekeluargaan dan koperasi ("Bapak Koperasi Indonesia"), perintisan politik luar negeri "Mendayung di Antara Dua Karang" (bebas aktif, 1948), serta memimpin delegasi Konferensi Meja Bundar 1949 yang menghasilkan pengakuan kedaulatan RI secara internasional.',
    legacyNote:
      'Menjadi teladan integritas pribadi, ketertiban konstitusi, dan ekonomi kerakyatan berbasis koperasi dalam sejarah modern Indonesia.',
  },
  'ki hajar dewantara': {
    eraHistory:
      'Terlahir dengan nama Raden Mas Soewardi Soerjaningrat pada 2 Mei 1889 di Yogyakarta, ia aktif sebagai jurnalis kritis dan anggota Tiga Serangkai pendiri Indische Partij. Tulisan terkenalnya "Als ik eens Nederlander was" (Seandainya Aku Seorang Belanda, 1913) berujung pada pengasingannya ke Belanda, tempat ia mendalami ilmu pedagogi progresif sebelum mendirikan Perguruan Nasional Taman Siswa pada 3 Juli 1922.',
    discoveriesAndWorks:
      'Merumuskan filosofi pendidikan terkenal: Ing Ngarsa Sung Tuladha (di depan memberi teladan), Ing Madya Mangun Karsa (di tengah membangun kehendak), dan Tut Wuri Handayani (di belakang memberi dorongan), serta metode pendidikan Among yang menghormati kodrat alam dan kemerdekaan belajar anak tanpa paksaan hukuman fisik.',
    legacyNote:
      'Diakui sebagai Bapak Pendidikan Nasional Indonesia; hari kelahirannya 2 Mei diperingati setiap tahun sebagai Hari Pendidikan Nasional.',
  },
  'kartini': {
    eraHistory:
      'Raden Adjeng Kartini lahir pada 21 April 1879 di Jepara dari keluarga bangsawan Jawa di tengah kuatnya adat pingitan kolonial abad ke-19. Meski hanya mengenyam sekolah dasar berbahasa Belanda (ELS), ia membaca luas buku serta surat kabar progresif Eropa dan berkorespondensi dengan sahabat-sahabatnya di Belanda untuk memperjuangkan akses sekolah bagi anak perempuan pribumi.',
    discoveriesAndWorks:
      'Kumpulan surat pemikirannya diterbitkan pasca-wafatnya dengan judul "Door Duisternis tot Licht" (Habis Gelap Terbitlah Terang, 1911). Ia sempat membuka sekolah kecil untuk perempuan di Jepara dan Rembang serta memperjuangkan kesetaraan pendidikan, kesehatan ibu-anak, dan pelatihan keterampilan pengukir kayu lokal.',
    legacyNote:
      'Ditetapkan sebagai Pahlawan Kemerdekaan Nasional dan menjadi penggerak utama tradisi sekolah perempuan (Sekolah Kartini) di Hindia Belanda awal abad ke-20.',
  },
  'habibie': {
    eraHistory:
      'Bacharuddin Jusuf Habibie lahir di Parepare, Sulawesi Selatan pada 25 Juni 1936 dan menempuh pendidikan teknik dirgantara di RWTH Aachen, Jerman Barat hingga meraih gelar doktor konstruksi pesawat terbang (summa cum laude). Setelah berkarier di industri pesawat Jerman (MBB), ia kembali ke Indonesia pada 1974 atas panggilan negara untuk memimpin pembangunan teknologi dirgantara IPTN (kini PT Dirgantara Indonesia), BPPT, dan menjabat Presiden RI ke-3 (1998–1999).',
    discoveriesAndWorks:
      'Di bidang teknik material dirgantara, ia merumuskan metode perhitungan perambatan retak lelah logam pada struktur badan pesawat hingga tingkat akurasi atomik yang dikenal internasional sebagai "Teori Habibie" (*Crack Progression*), serta merancang pesawat komuter N-250 Gatotkaca berkendali fly-by-wire.',
    legacyNote:
      'Sebagai Presiden ke-3 RI, ia mengesahkan kebebasan pers, penghapusan status tahanan politik, otonomi daerah awal, dan menstabilkan nilai tukar rupiah pasca krisis 1998.',
  },
  'soedirman': {
    eraHistory:
      'Lahir di Purbalingga pada 24 Januari 1916, Soedirman awalnya berkarier sebagai guru sekolah Muhammadiyah dan pandu Hizbul Wathan sebelum mengikuti pelatihan perwira PETA pada masa pendudukan Jepang. Pada 12 November 1945 di Yogyakarta ia terpilih sebagai Panglima Besar Tentara Keamanan Rakyat (TKR/TNI) pertama pada usia 29 tahun dan memimpin kemenangan Pertempuran Ambarawa.',
    discoveriesAndWorks:
      'Ketika Agresi Militer Belanda II menduduki Yogyakarta pada Desember 1948 dan ia dalam kondisi sakit tuberkulosis berat dengan satu paru-paru aktif, Soedirman menolak menyerah dan memimpin perang gerilya selama tujuh bulan menempuh rute >1.000 km melintasi pegunungan Jawa Tengah–Jawa Timur dengan tandu guna membuktikan eksistensi TNI dan kedaulatan Republik.',
    legacyNote:
      'Membentuk doktrin dasar kemanunggalan TNI bersama rakyat desa ("Tentara adalah anak kandung rakyat") yang menopang Serangan Umum 1 Maret 1949.',
  },
  'diponegoro': {
    eraHistory:
      'Pangeran Diponegoro (1785–1855), putra sulung Sultan Hamengkubuwono III dari Keraton Yogyakarta, tumbuh di Tegalrejo dalam suasana keprihatinan atas pajak berat kolonial, penyewaan tanah petani ke pengusaha Eropa, dan campur tangan Belanda di urusan adat keraton. Penancapan patok jalan paksa melintasi makam leluhurnya di Tegalrejo memicu meletusnya Perang Jawa (1825–1830).',
    discoveriesAndWorks:
      'Selama lima tahun ia memimpin perang gerilya besar yang menyatukan bangsawan, ulama seperti Kyai Mojo, panglima muda Sentot Alibasyah, dan petani desa, hampir membangkrutkan kas Hindia Belanda. Dalam pengasingan di Makassar ia menulis autobiografi monumental "Babad Diponegoro".',
    legacyNote:
      'Naskah Babad Diponegoro diakui UNESCO sebagai warisan Memory of the World (2013), sementara perjuangannya menginspirasi gerakan kemerdekaan nasional Indonesia.',
  },
  'tan malaka': {
    eraHistory:
      'Sutan Ibrahim bergelar Datuk Tan Malaka (1897–1949) lahir di Nagari Pandam Gadang, Sumatra Barat, belajar ilmu pendidikan di Haarlem Belanda, lalu menjadi tokoh pergerakan anti-kolonial lintas Asia. Ia menjadi penulis Indonesia pertama yang merumuskan gagasan utuh bentuk negara republik merdeka jauh sebelum Proklamasi melalui risalah "Naar de Republiek Indonesia" (1925) di pengasingan Guangzhou.',
    discoveriesAndWorks:
      'Karya intelektual terbesarnya, "Madilog" (Materialisme, Dialektika, Logika, ditulis 1942–1943 di Rawajati Jakarta), berupaya membebaskan cara berpikir masyarakat Nusantara dari tahayul menuju penalaran rasional dan ilmiah. Selama Revolusi 1945 ia mendorong konsolidasi perjuangan rakyat semesta.',
    legacyNote:
      'Diakui sebagai Pahlawan Nasional RI (1963) dan dikenang atas kontribusi filsafat berpikir ilmiah serta konsep negara republik awal.',
  },
  'albert einstein': {
    eraHistory:
      'Lahir di Ulm, Kerajaan Württemberg (Jerman) pada 14 Maret 1879, Albert Einstein bekerja sebagai pemeriksa paten kelas tiga di Kantor Paten Bern, Swiss ketika menerbitkan empat makalah revolusioner pada tahun 1905 ("Annus Mirabilis") tanpa afiliasi laboratorium universitas besar. Setelah mengajar di Zurich, Praha, dan Berlin, ia berimigrasi ke Amerika Serikat pada 1933 dan bergabung di Institute for Advanced Study, Princeton.',
    discoveriesAndWorks:
      'Temuan utamanya meliputi: (1) Efek fotolistrik (membuktikan cahaya berupa paket kuanta energi/foton, mengantar Nobel Fisika 1921 dan menjadi dasar sel panel surya); (2) Gerak Brown (bukti empiris keberadaan atom dan molekul); (3) Teori Relativitas Khusus (1905) beserta kesetaraan massa-energi $E = mc^2$; dan (4) Teori Relativitas Umum (1915) yang menjelaskan gravitasi sebagai kelengkungan ruang-waktu, terbukti lewat pembelokan cahaya bintang saat gerhana matahari 1919.',
    legacyNote:
      'Tanpa koreksi dilatasi waktu Relativitas Khusus dan Umum Einstein, sistem satelit GPS modern akan melenceng beberapa kilometer setiap harinya. Temuannya juga mendasari teknologi laser (emisi terstimulasi) dan astrofisika lubang hitam serta gelombang gravitasi.',
  },
  'isaac newton': {
    eraHistory:
      'Sir Isaac Newton (1643–1727) lahir di Woolsthorpe, Inggris dan menempuh pendidikan di Trinity College, Cambridge. Saat wabah pes melanda London dan kampus ditutup (1665–1666), ia mengisolasi diri di desa asalnya ("Tahun Keajaiban") dan merumuskan dasar-dasar mekanika, optika, dan kalkulus sebelum menerbitkan mahakarya "Philosophiae Naturalis Principia Mathematica" pada 1687.',
    discoveriesAndWorks:
      'Temuan utamanya meliputi: (1) Tiga Hukum Gerak Newton tentang inersia, percepatan gaya ($F = m\\cdot a$), dan aksi-reaksi; (2) Hukum Gravitasi Universal yang menjelaskan jatuhnya benda di Bumi sekaligus orbit bulan dan planet dengan satu persamaan matematika; (3) Pengembangan Kalkulus diferensial-integral (bersamaan dengan Leibniz); dan (4) Pembuktian lewat prisma kaca bahwa cahaya putih terdiri atas spektrum warna pelangi serta perancangan teleskop pantul Newtonian pertama.',
    legacyNote:
      'Menyatukan hukum fisika langit dan Bumi selama lebih dari dua abad serta menjadi fondasi mekanika teknik, jembatan, pesawat terbang, dan lintasan peluncuran roket antariksa; namanya diabadikan sebagai satuan SI gaya (Newton).',
  },
  'marie curie': {
    eraHistory:
      'Terlahir sebagai Maria Skłodowska di Warsawa, Polandia pada 7 November 1867 di bawah kekuasaan Kekaisaran Rusia, ia mengikuti universitas bawah tanah sebelum hijrah ke Paris dan belajar fisika-matematika di Sorbonne. Di laboratorium sederhana berupa bekas gudang beratap bocor bersama suaminya Pierre Curie, ia mengolah berton-ton bijih tambang pitchblende secara manual untuk mengisolasi unsur baru.',
    discoveriesAndWorks:
      'Marie Curie memperkenalkan istilah "radioaktivitas", membuktikan sifat radioaktif berasal dari dalam atom itu sendiri (bukan reaksi kimia), dan pada 1898 bersama Pierre menemukan dua unsur baru: **Polonium** (Z=84) dan **Radium** (Z=88). Pada Perang Dunia I ia mengembangkan unit mobil sinar-X lapangan ("Petites Curies") untuk mendeteksi pecahan peluru pada prajurit terluka.',
    legacyNote:
      'Ilmuwan pertama di dunia peraih dua Hadiah Nobel pada dua disiplin sains berbeda (Fisika 1903 dan Kimia 1911), sekaligus perintis radioterapi kanker dan kedokteran nuklir.',
  },
  'nikola tesla': {
    eraHistory:
      'Lahir di Smiljan (wilayah Kekaisaran Austria, kini Kroasia) pada 10 Juli 1856, Nikola Tesla mempelajari teknik elektro di Graz dan Praha sebelum bekerja di Eropa lalu pindah ke New York (1884). Setelah sempat bekerja singkat untuk Thomas Edison dan berpisah akibat perbedaan visi teknis arus searah vs arus bolak-balik, ia bermitra dengan George Westinghouse untuk membangun jaringan transmisi listrik jarak jauh.',
    discoveriesAndWorks:
      'Penemuan krusialnya antara lain: (1) Motor induksi arus bolak-balik (AC) polifase dan generator AC tanpa komutator sikat gesek yang rapuh; (2) Sistem distribusi listrik AC tegangan tinggi jarak jauh yang terbukti sukses di PLTA Air Terjun Niagara (1895); (3) Kumparan Tesla berfrekuensi tinggi; serta (4) Demonstrasi perahu kendali jarak jauh radio nirkabel paling awal (1898).',
    legacyNote:
      'Sistem listrik AC polifase menjadi standar jaringan transmisi kelistrikan rumah dan industri sedunia hingga kini; namanya menjadi satuan SI kerapatan fluks magnetik (Tesla).',
  },
  'charles darwin': {
    eraHistory:
      'Lahir di Shrewsbury, Inggris pada 12 Februari 1809, Charles Darwin awalnya menempuh studi kedokteran di Edinburgh lalu teologi di Cambridge sebelum bergabung sebagai naturalis sukarela dalam pelayaran keliling dunia lima tahun di atas kapal HMS Beagle (1831–1836). Pengamatan fauna Kepulauan Galápagos, fosil Amerika Selatan, dan terumbu karang membawanya pada penyusunan teori evolusi selama dua dekade sebelum terbitnya "On the Origin of Species" (1859).',
    discoveriesAndWorks:
      'Merumuskan mekanisme **Seleksi Alam** (*Natural Selection*), yakni bagaimana variasi sifat genetik yang menguntungkan kelangsungan hidup dan reproduksi diwariskan lebih banyak dari generasi ke generasi hingga membentuk adaptasi dan pemisahan spesies baru dari nenek moyang bersama.',
    legacyNote:
      'Meletakkan kerangka pemersatu biologi modern, ekologi konservasi, genetika populasi, dan penjelasan evolusi resistensi antibiotik pada mikroorganisme.',
  },
  'galileo galilei': {
    eraHistory:
      'Lahir di Pisa, Italia pada 15 Februari 1564 pada masa puncak Renaisans, Galileo mengajar matematika di Universitas Pisa dan Padua. Ia melakukan eksperimen kinematika benda jatuh dan bidang miring sebelum menyempurnakan lensa teropong Belanda menjadi teleskop astronomi pembesaran ~20–30x pada 1609 untuk mengamati langit malam.',
    discoveriesAndWorks:
      'Pengamatan teleskopnya menemukan kawah dan gunung di permukaan Bulan, empat satelit terbesar Jupiter (Satelit Galilean: Io, Europa, Ganymede, Callisto), serta fase-fase penuh Planet Venus yang membuktikan model heliosentris Copernicus bahwa planet mengitari Matahari. Dalam buku "Sidereus Nuncius" dan "Discorsi", ia merumuskan metode eksperimen matematis atas gerak jatuh bebas dan inersia.',
    legacyNote:
      'Diakui sebagai Bapak Astronomi Observasi dan Bapak Metode Ilmiah Modern karena memadukan eksperimen terkontrol dengan pembuktian bahasa matematika.',
  },
  'louis pasteur': {
    eraHistory:
      'Lahir di Dole, Prancis pada 27 Desember 1822, Louis Pasteur memulai kariernya sebagai ahli kimia kristalografi sebelum meneliti proses fermentasi anggur dan bir di Universitas Lille serta École Normale Supérieure Paris. Eksperimen labu berleher angsanya secara telak mematahkan teori kuno generasi spontan (*abiogenesis*).',
    discoveriesAndWorks:
      'Menegakkan **Teori Kuman Penyakit** (*Germ Theory*), menciptakan teknik **Pasteurisasi** (pemanasan terkendali pada suhu tertentu untuk mematikan patogen tanpa merusak gizi susu atau cairan pangan), serta mengembangkan vaksin melemahkan untuk antraks ternak dan **vaksin rabies** manusia pertama yang berhasil menyelamatkan Joseph Meister pada 1885.',
    legacyNote:
      'Standar higienitas pangan dunia (susu terpasteurisasi), prosedur sterilisasi medis, dan dasar ilmu imunologi pencegahan modern.',
  },
  'alexander fleming': {
    eraHistory:
      'Lahir di Ayrshire, Skotlandia pada 6 Agustus 1881, Sir Alexander Fleming bekerja sebagai ahli bakteriologi di Rumah Sakit St. Mary, London setelah menyaksikan langsung tingginya angka kematian prajurit akibat infeksi luka pada Perang Dunia I. Pada September 1928, ia menemukan koloni jamur liar di cawan petri bakteri *Staphylococcus* yang lupa dicuci setelah berlibur.',
    discoveriesAndWorks:
      'Fleming mengidentifikasi bahwa kapang *Penicillium notatum* menghasilkan senyawa aktif yang melisiskan bakteri di sekelilingnya dan menamainya **Penisilin**—antibiotik efektif pertama di dunia (yang kemudian dimurnikan untuk produksi massal oleh Howard Florey dan Ernst Chain). Sebelumnya ia juga menemukan enzim antibakteri alami **lisozim** pada air mata dan ludah.',
    legacyNote:
      'Mengakhiri era di mana goresan kecil atau radang tenggorokan bakteri bisa berujung kematian, menyelamatkan ratusan juta nyawa sejak Perang Dunia II.',
  },
  'ada lovelace': {
    eraHistory:
      'Augusta Ada King, Countess of Lovelace (1815–1852), lahir di London sebagai putri penyair Lord Byron dan dibimbing langsung matematika tingkat tinggi oleh Mary Somerville serta Augustus De Morgan untuk menjauhkan dirinya dari kecenderungan puisi emosional.',
    discoveriesAndWorks:
      'Saat menerjemahkan dan memberi catatan tambahan (Notes A–G) atas artikel Luigi Menabrea mengenai mesin hitung *Analytical Engine* rancangan Charles Babbage pada 1843, ia menyusun algoritma langkah demi langkah penghitung **Bilangan Bernoulli**—diakui luas sebagai **program komputer tertulis pertama di dunia**—dan memprediksi mesin komputasi kelak mampu mengolah musik, grafis, serta simbol umum di luar sekadar angka.',
    legacyNote:
      'Dihormati sebagai programmer komputer pertama sepanjang sejarah serta diabadikan menjadi nama bahasa pemrograman berkeandalan tinggi **Ada**.',
  },
  'alan turing': {
    eraHistory:
      'Alan Mathison Turing (1912–1954), matematikawan dan logikawan kelahiran London, menyelesaikan studi di Cambridge dan Princeton sebelum menjadi tokoh sentral tim pemecah sandi militer Bletchley Park Inggris selama Perang Dunia II.',
    discoveriesAndWorks:
      'Dalam makalah 1936 "On Computable Numbers", ia merumuskan konsep matematis **Mesin Turing** yang mendefinisikan batas komputasi algoritma serta arsitektur komputer serbaguna (*universal machine*). Pada PD II ia merancang mesin elektromekanis **Bombe** pemecah sandi Enigma Jerman yang mempercepat berakhirnya perang, lalu pada 1950 mencetuskan **Uji Turing** sebagai tolok ukur awal kecerdasan buatan.',
    legacyNote:
      'Dianggap Bapak Ilmu Komputer Teoretis dan Kecerdasan Buatan; namanya menjadi penghargaan tertinggi ilmu komputer setara Nobel yaitu **Turing Award**.',
  },
  'ibnu sina': {
    eraHistory:
      'Abu Ali al-Husayn bin Abdullah bin Sina (Avicenna, 980–1037) lahir di Afshana dekat Bukhara (kini Uzbekistan) pada Zaman Keemasan Keilmuan Islam. Pada usia 18 tahun ia telah menguasai kedokteran, filsafat, astronomi, dan dipercaya mengobati penguasa Samaniyah sehingga memperoleh akses khusus ke perpustakaan istana yang kaya naskah Yunani, Persia, dan India.',
    discoveriesAndWorks:
      'Menulis ensiklopedia medis lima jilid **"Al-Qanun fi al-Tibb" (*The Canon of Medicine*, 1025)** yang memperkenalkan prinsip **karantina 40 hari** pemutus penularan wabah, uji klinis efek obat pada manusia, klasifikasi gejala penyakit menular melalui air dan udara, anatomi klinis, serta ratusan formula farmakologi teruji.',
    legacyNote:
      'Karyanya menjadi buku teks standar utama fakultas kedokteran di Baghdad, Andalusia, hingga universitas-universitas Eropa selama lebih dari 500 tahun.',
  },
  'al-khawarizmi': {
    eraHistory:
      'Muhammad bin Musa al-Khawarizmi (ca. 780–850) lahir di wilayah Khwarazm (kini Uzbekistan–Turkmenistan) dan berkarya sebagai ilmuwan terkemuka di lembaga riset **Baitul Hikmah (*House of Wisdom*)** Bagdad pada masa Khalifah al-Ma\'mun.',
    discoveriesAndWorks:
      'Kitabnya *"Al-Kitab al-Mukhtasar fi Hisab al-Jabr wal-Muqabala"* membakukan metode penyelesaian persamaan linear dan kuadratik secara sistematis, melahirkan istilah **"Aljabar"** (*al-jabr*). Kitab aritmetikanya memperkenalkan sistem bilangan desimal posisional Hindu-Arab (0–9) ke dunia Islam dan Eropa, sementara pelafalan Latin namanya (*Algoritmi*) melahirkan kata **"Algoritma"**.',
    legacyNote:
      'Menyusun pula tabel astronomi (*Zij al-Sindhind*) dan peta geografi perbaikan atas karya Ptolemeus, menjadikannya pilar utama matematika, pemrograman, dan sains data modern.',
  },
  'rosalind franklin': {
    eraHistory:
      'Rosalind Elsie Franklin (1920–1958) lahir di London dan meraih gelar doktor kimia fisik dari Universitas Cambridge sebelum meneliti struktur kristalografi batu bara di Paris dan kemudian bekerja di Laboratorium Biofisika King\'s College London.',
    discoveriesAndWorks:
      'Memakai teknik presisi **difraksi sinar-X** terhadap serat molekul DNA terhidrasi, ia dan mahasiswanya Raymond Gosling menghasilkan potret bersejarah **Photo 51** (1952) yang memperlihatkan pola silang X khas struktur **heliks ganda** beserta ukuran jarak pasangan basa dan tulang punggung fosfat di sisi luar. Ia juga memetakan struktur virus mosaik tembakau (TMV) dan virus polio.',
    legacyNote:
      'Data eksperimental presisi Rosalind Franklin merupakan bukti fisik penentu di balik model struktur DNA Watson–Crick dan membuka era genetika molekuler modern.',
  },
  'tim berners-lee': {
    eraHistory:
      'Sir Timothy John Berners-Lee (lahir London, 8 Juni 1955) bekerja sebagai insinyur perangkat lunak dan fisikawan di organisasi riset nuklir Eropa **CERN** (Jenewa, Swiss) ketika menghadapi kesulitan ilmuwan dari berbagai negara untuk saling berbagi dokumen di ratusan jenis komputer yang tidak kompatibel.',
    discoveriesAndWorks:
      'Antara 1989–1990 ia merancang dan mengimplementasikan tiga pilar standar terbuka **World Wide Web (WWW)**: pengalamatan **URL/URI**, protokol pertukaran **HTTP**, bahasa markah **HTML**, sekaligus menulis peramban web pertama (*WorldWideWeb*) dan server HTTP pertama di atas komputer NeXT.',
    legacyNote:
      'Menyerahkan spesifikasi standar Web ke domain publik tanpa paten berbayar pada 1993 sehingga internet dapat diakses bebas seluruh umat manusia dan menjadi tulang punggung dokumentasi digital hingga era offline web.',
  },
};

const CURATED_COUNTRY_HISTORY: Record<string, CuratedCountryHistory> = {
  'indonesia': {
    historyAndFormation:
      'Kepulauan Nusantara telah menjadi jalur pelayaran dan peradaban maritim sejak era kerajaan awal Kutai, Tarumanegara, Sriwijaya (pusat niaga dan pendidikan Buddha abad ke-7–13 di Sumatra), Majapahit (abad ke-13–15 di Jawa), serta jaringan kesultanan Islam maritim dari Aceh, Banten, Demak, Mataram, Gowa-Tallo, hingga Ternate-Tidore. Setelah lebih dari tiga abad kolonialisme VOC/Hindia Belanda dan pendudukan Jepang (1942–1945), kesadaran persatuan sejak Budi Utomo 1908 dan Sumpah Pemuda 1928 berpuncak pada Proklamasi Kemerdekaan 17 Agustus 1945 oleh Soekarno dan Mohammad Hatta.',
    geographyAndSociety:
      'Melalui Deklarasi Djuanda 1957 yang diakui dalam hukum laut PBB UNCLOS 1982, Indonesia adalah negara kepulauan terbesar dunia yang terdiri atas lebih dari 17.000 pulau di lintasan garis khatulistiwa dan pertemuan tiga lempeng tektonik aktif (Indo-Australia, Eurasia, Pasifik). Keragaman >1.300 kelompok etnis dan >700 bahasa daerah dipersatukan oleh Bahasa Indonesia dan falsafah Pancasila di bawah sistem 38 provinsi.',
  },
  'jepang': {
    historyAndFormation:
      'Peradaban Jepang berkembang sejak periode Jomon, Yayoi, zaman klasik Nara-Heian, era kekuasaan shogun (Kamakura hingga Keshogunan Tokugawa yang menjalankan politik isolasi terukur Sakoku selama >200 tahun). Restorasi Meiji pada 1868 memicu modernisasi industri, pendidikan, dan militer pesat sebelum kehancuran Perang Dunia II pada 1945 mendorong lahirnya konstitusi damai 1947 dan kebangkitan ekonomi-teknologi papan atas dunia.',
    geographyAndSociety:
      'Membentang pada empat pulau utama (Honshu, Hokkaido, Kyushu, Shikoku) dan ribuan pulau kecil sepanjang Cincin Api Pasifik, sekitar 70% daratannya berupa pegunungan vulkanik berhutan sehingga Jepang menjadi rujukan global rekayasa arsitektur tahan gempa dan sistem peringatan dini bencana.',
  },
  'tiongkok': {
    historyAndFormation:
      'Berakar di lembah Sungai Kuning dan Sungai Yangtze selama lebih dari 4.000 tahun, Tiongkok mewarisi suksesi dinasti besar mulai dari Qin (penyatuan aksara dan Tembok Besar awal), Han (Jalur Sutra dan penemuan kertas/seismograf), Tang–Song (mesin cetak, kompas, bubuk mesiu), Ming, hingga Qing. Setelah runtuhnya kekaisaran pada Revolusi Xinhai 1911 dan periode panjang perang saudara serta PD II, Republik Rakyat Tiongkok berdiri pada 1 Oktober 1949 dan sejak reformasi akhir 1970-an tumbuh menjadi pusat manufaktur serta sains dunia.',
    geographyAndSociety:
      'Dengan bentang alam dari Dataran Tinggi Tibet di barat hingga delta sungai subur di pesisir timur, Tiongkok memiliki variasi iklim sangat luas dari gurun Gobi hingga subtropis lembap.',
  },
  'india': {
    historyAndFormation:
      'Sebagai tempat lahir Peradaban Lembah Indus, tradisi Veda, Buddhisme, Jainisme, serta kejayaan Dinasti Maurya, Gupta, hingga Kesultanan Mughal, India memiliki warisan panjang di bidang matematika (konsep angka nol dan sistem desimal), kedokteran Ayurweda, dan perdagangan rempah Samudra Hindia. Gerakan kemerdekaan damai (*Satyagraha*) di bawah Mahatma Gandhi dan Jawaharlal Nehru membuahkan kemerdekaan pada 15 Agustus 1947 dan konstitusi republik demokratis terpadat dunia.',
    geographyAndSociety:
      'Berbatasan dengan pegunungan tertinggi Himalaya di utara, Dataran Aluvial Gangga–Indus yang subur, Dataran Tinggi Dekkan, serta Semenanjung tropis yang sangat dipengaruhi angin muson Asia Selatan.',
  },
  'mesir': {
    historyAndFormation:
      'Peradaban Mesir Kuno di sepanjang Sungai Nil bersatu sejak ~3100 SM dengan warisan piramida Giza, aksara hieroglif, geometri irigasi banjir tahunan, serta perpustakaan Iskandariah Helenistik. Setelah periode Romawi, penaklukan Islam abad ke-7 menjadikan Kairo salah satu pusat keilmuan Arab melalui Universitas Al-Azhar (970 M); Republik Mesir modern terbentuk pasca Revolusi 1952 dan memegang peran strategis atas Terusan Suez.',
    geographyAndSociety:
      'Lebih dari 90% wilayahnya berupa Gurun Sahara dan Sinai, sehingga hampir seluruh permukiman, pertanian, dan kota besar berpusat di sepanjang lembah serta delta subur Sungai Nil.',
  },
  'amerika serikat': {
    historyAndFormation:
      'Dihuni selama ribuan tahun oleh ratusan bangsa pribumi Amerika sebelum kolonisasi Eropa abad ke-16–17, tiga belas koloni Inggris memproklamasikan Kemerdekaan pada 4 Juli 1776 dengan konstitusi federal 1787. Setelah memperluas wilayah ke barat, melewati Perang Saudara penghapusan perbudakan (1861–1865), serta dua Perang Dunia, Amerika Serikat berkembang menjadi pusat ekonomi, inovasi komputasi, penerbangan antariksa, dan pengaruh geopolitik global.',
    geographyAndSociety:
      'Membentang dari pantai Atlantik ke Pasifik (plus Alaska Arktik dan kepulauan tropis Hawaii), mencakup padang rumput Great Plains, Pegunungan Rocky, dan lembah sungai Mississippi.',
  },
  'inggris': {
    historyAndFormation:
      'Britania Raya (Inggris, Skotlandia, Wales, dan Irlandia Utara) mewarisi tradisi hukum konstitusional bertahap sejak Magna Carta 1215, penyatuan mahkota 1707, hingga pelopor Revolusi Industri abad ke-18 berbasis mesin uap, batu bara, perkeretaapian, dan kekuatan angkatan laut global sebelum bertransformasi menjadi persemakmuran negara-negara modern pada abad ke-20.',
    geographyAndSociety:
      'Terdiri dari pulau utama Britania Raya dan bagian timur laut Pulau Irlandia dengan iklim maritim sejuk dipengaruhi Arus Teluk Atlantik.',
  },
  'belanda': {
    historyAndFormation:
      'Berjuang membangun lahan daratan di bawah permukaan laut melalui sistem polder, tanggul, dan kincir angin sejak Abad Pertengahan, Belanda meraih kemerdekaan dari Spanyol pada abad ke-16–17 dan mengalami masa niaga maritim serta sains (Huygens, Leeuwenhoek) beserta sejarah panjang kolonialisme VOC/Hindia Belanda di Nusantara hingga pengakuan kedaulatan Indonesia pada 1949.',
    geographyAndSociety:
      'Berada di delta sungai Rhine, Meuse, dan Scheldt di tepi Laut Utara; sekitar seperempat daratan berada di bawah permukaan laut dengan rekayasa bendungan Delta Works kelas dunia.',
  },
  'jerman': {
    historyAndFormation:
      'Dari warisan negara-negara Kekaisaran Romawi Suci, penemuan mesin cetak Gutenberg, hingga penyatuan negara bangsa Jerman pada 1871 oleh Otto von Bismarck, Jerman tumbuh menjadi pusat sains kimia, fisika, dan teknik mesin Eropa. Setelah tragedi dua Perang Dunia dan terbelah menjadi Jerman Barat dan Timur selama Perang Dingin, penyatuan kembali terjadi pada 3 Oktober 1990 menjadi salah satu motor ekonomi dan riset Uni Eropa.',
    geographyAndSociety:
      'Membentang dari pantai Laut Utara dan Laut Baltik melewati dataran rendah utara, lembah sungai Rhine–Elbe–Danube, hingga Pegunungan Alpen Bavaria di selatan.',
  },
  'prancis': {
    historyAndFormation:
      'Sejak era Galia-Romawi, Kerajaan Franka, era Pencerahan intelektual abad ke-18, hingga Revolusi Prancis 1789 yang melahirkan Deklarasi Hak Asasi Manusia dan Warga Negara serta pembakuan sistem metrik SI modern, Prancis berperan sentral dalam sejarah hukum sipil, seni, sains, dan integrasi Uni Eropa.',
    geographyAndSociety:
      'Berbentuk heksagonal yang menghadap Laut Utara, Selat Inggris, Samudra Atlantik, serta Laut Tengah, dengan puncak Alpen Mont Blanc dan lembah sungai Seine, Loire, serta Rhône.',
  },
  'arab saudi': {
    historyAndFormation:
      'Jantung Semenanjung Arab sebagai tempat lahir agama Islam dan dua kota suci Makkah–Madinah sejak abad ke-7 M, wilayah Hijaz dan Najd disatukan oleh Raja Abdulaziz bin Saud hingga berdirinya Kerajaan Arab Saudi modern pada tahun 1932, disusul penemuan cadangan minyak raksasa pada 1938 yang mengubah perekonomiannya.',
    geographyAndSociety:
      'Didominasi dataran tinggi gurun termasuk Rub al-Khali (gurun pasir berkelanjutan terbesar dunia) dengan iklim kering panas serta pesisir strategis Laut Merah dan Teluk Persia.',
  },
  'malaysia': {
    historyAndFormation:
      'Memiliki akar sejarah maritim bersama Nusantara sejak Kesultanan Melaka abad ke-15 sebagai pusat perdagangan Selat Malaka, diikuti masa kolonial Inggris di Negeri-Negeri Selat dan Kalimantan Utara. Federasi Tanah Melayu merdeka pada 31 Agustus 1957 lalu membentuk Malaysia bersama Sabah dan Sarawak pada 16 September 1963.',
    geographyAndSociety:
      'Terdiri dari dua kawasan terpisah Laut Cina Selatan, yaitu Semenanjung Malaya di daratan Asia dan Sabah-Sarawak di Pulau Kalimantan beriklim hutan hujan tropis.',
  },
  'turki': {
    historyAndFormation:
      'Semenanjung Anatolia menjadi persimpangan peradaban kuno Hitit, Yunani, Romawi Timur (Bizantium di Konstantinopel), Kesultanan Seljuk, dan Kekaisaran Ottoman (1299–1922) yang pernah membentang di tiga benua. Republik Turki modern didirikan pada 1923 oleh Mustafa Kemal Atatürk dengan pemindahan ibu kota ke Ankara.',
    geographyAndSociety:
      'Menghubungkan Benua Asia dan Eropa melintasi Selat Bosporus dan Dardanela, dikelilingi Laut Hitam, Laut Marmara, Laut Aegea, dan Laut Tengah serta zona sesar aktif Anatolia.',
  },
  'rusia': {
    historyAndFormation:
      'Bermula dari konfederasi Rus Kiev, Keharyapatihan Moskow, dan Kekaisaran Rusia di bawah Peter yang Agung, negara ini beralih menjadi Uni Soviet setelah Revolusi 1917 hingga pembubarannya pada Desember 1991 yang melahirkan Federasi Rusia modern.',
    geographyAndSociety:
      'Negara terluas di dunia melintasi 11 zona waktu dari Eropa Timur sampai pesisir Pasifik Siberia, mencakup hutan boreal taiga terluas di Bumi, tundra Arktik, dan Danau Baikal terdalam.',
  },
  'brasil': {
    historyAndFormation:
      'Dihuni masyarakat adat Amazon dan pesisir sebelum kedatangan penjelajah Portugis tahun 1500, Brasil meraih kemerdekaan pada 1822 sebagai kekaisaran sebelum menjadi republik pada 1889 serta membangun ibu kota terencana Brasília di pedalaman pada 1960.',
    geographyAndSociety:
      'Negara terbesar di Amerika Selatan yang menaungi sekitar 60% Hutan Hujan Amazon (hutan hujan tropis terbesar Bumi) dan cekungan aliran Sungai Amazon.',
  },
  'australia': {
    historyAndFormation:
      'Dihuni masyarakat Aborigin dan Penduduk Selat Torres selama >50.000 tahun sebelum kolonisasi Inggris abad ke-18 yang berawal dari koloni narapidana di New South Wales (1788). Keenam koloni bersatu menjadi Persemakmuran Australia pada 1 Januari 1901.',
    geographyAndSociety:
      'Benua sekaligus negara dengan ekosistem fauna marsupial endemik unik (kanguru, koala, platipus), gurun pedalaman Outback luas, dan gugusan terumbu karang Great Barrier Reef.',
  },
};

function findCuratedFigure(titleLower: string): CuratedFigureHistory | undefined {
  for (const key of Object.keys(CURATED_WHO_IS_HISTORY)) {
    if (titleLower.includes(key)) {
      return CURATED_WHO_IS_HISTORY[key];
    }
  }
  return undefined;
}

function findCuratedCountry(titleLower: string): CuratedCountryHistory | undefined {
  const clean = titleLower.replace(/\s*\([^)]*\)/g, '').trim();
  if (CURATED_COUNTRY_HISTORY[clean]) return CURATED_COUNTRY_HISTORY[clean];
  for (const key of Object.keys(CURATED_COUNTRY_HISTORY)) {
    if (clean === key || clean.startsWith(`${key} `)) {
      return CURATED_COUNTRY_HISTORY[key];
    }
  }
  return undefined;
}

function describeEraFromTitleOrYear(title: string, tahun?: string): string {
  const src = `${title} ${tahun ?? ''}`;
  const isSm = /\bSM\b/i.test(src);
  const yearMatch = src.match(/\b(\d{2,4})\b/);
  if (!yearMatch) {
    return 'Berkarya pada lintasan sejarah keilmuan atau kemasyarakatan yang terdokumentasi dalam arsip biografi resmi kategori ini.';
  }
  const num = parseInt(yearMatch[1], 10);
  if (isSm) {
    return `Hidup dan berkarya pada Era Klasik Kuno sebelum Masehi (sekitar abad ke-${Math.ceil(num / 100)} SM), masa ketika tradisi penalaran filsafat, matematika deduktif, pengamatan astronomi tanpa teleskop, dan penulisan risalah awal berkembang pesat.`;
  }
  if (num < 600) {
    return `Hidup pada abad-abad awal Masehi (era ${num} M), masa konsolidasi kerajaan klasik, jalur pertukaran ilmu pengetahuan antarperadaban, serta penciptaan teknologi dasar awal seperti kertas dan instrumentasi alam.`;
  }
  if (num < 1400) {
    return `Hidup pada Zaman Pertengahan dan Masa Keemasan Keilmuan (abad ke-${Math.ceil(num / 100)}), masa ketika observatorium, rumah ilmu pengetahuan, terjemahan naskah lintas bahasa, serta perdagangan rempah dan maritim antarkawasan berkembang pesat.`;
  }
  if (num < 1700) {
    return `Hidup pada era Renaisans dan Revolusi Ilmiah Awal (abad ke-${Math.ceil(num / 100)}), periode ketika metode eksperimen terkontrol, pencetakan buku mekanis, pengamatan teleskop–mikroskop, dan penjelajahan samudra mengubah peta pengetahuan manusia.`;
  }
  if (num < 1850) {
    return `Hidup pada abad Pencerahan hingga Revolusi Industri Pertama (abad ke-${Math.ceil(num / 100)}), masa lahirnya kimia kuantitatif, kelistrikan awal, mesin uap, vaksinasi, sekaligus dinamika perlawanan terhadap monopoli kolonial di berbagai belahan dunia.`;
  }
  if (num < 1945) {
    return `Hidup pada era Industrialisasi Lanjut dan Kebangkitan Nasional Modern (akhir abad ke-19 hingga awal abad ke-20), periode percepatan fisika kuantum, mikrobiologi, elektronika, penerbangan awal, serta lahirnya kesadaran organisasi kemerdekaan modern di Nusantara dan dunia.`;
  }
  return `Hidup dan berkiprah pada Era Modern abad ke-20 hingga ke-21, periode konsolidasi negara merdeka, ilmu komputer dan ruang angkasa, genetika molekuler, teknologi kesehatan publik, serta kerja sama ilmiah global.`;
}

function getRegionalCountryHistory(kawasan?: string): string {
  const kw = (kawasan ?? '').toLowerCase();
  if (kw.includes('asia tenggara')) {
    return 'Kawasan Asia Tenggara memiliki sejarah panjang jaringan maritim pelayaran rempah antar-pulau dan sungai besar (Mekong, Irrawaddy, Chao Phraya), kerajaan agraris-maritim klasik, era kolonialisme Eropa pada abad ke-16–20, hingga fase kemerdekaan pasca-Perang Dunia II dan kerja sama regional ASEAN (berdiri 1967).';
  }
  if (kw.includes('asia timur')) {
    return 'Kawasan Asia Timur dibentuk oleh warisan peradaban sungai tua, sistem aksara dan filosofi klasik yang berpengaruh luas, era transisi kekaisaran menuju modernisasi industri cepat abad ke-19–20, serta peran besar dalam rantai manufaktur dan teknologi global masa kini.';
  }
  if (kw.includes('asia selatan')) {
    return 'Sejarah Asia Selatan berakar dari peradaban awal Lembah Indus dan jaringan perdagangan Samudra Hindia, tradisi keagamaan serta keilmuan klasik Asia, era kolonial hingga proses dekolonisasi pertengahan abad ke-20 yang melahirkan negara-negara republik modern di anak benua tersebut.';
  }
  if (kw.includes('asia tengah')) {
    return 'Berada di jantung Jalur Sutra kuno penghubung Tiongkok, Persia, Timur Tengah, dan Eropa, kawasan stepa dan pegunungan Asia Tengah menjadi pusat pertukaran niaga dan keilmuan klasik sebelum tergabung ke kekaisaran Rusia/Uni Soviet dan meraih kedaulatan republik merdeka pada 1991.';
  }
  if (kw.includes('timur tengah') || kw.includes('asia barat') || kw.includes('levant') || kw.includes('kaukasus')) {
    return 'Kawasan Asia Barat/Timur Tengah adalah salah satu tempat lahir pertanian awal, tulisan kuno, hukum peradaban Mesopotamia–Levant, dan tiga agama besar dunia, yang kemudian mengalami dinamika kekaisaran besar, pembagian batas politik modern abad ke-20, serta pengembangan energi dan perdagangan lintas benua.';
  }
  if (kw.includes('eropa')) {
    return 'Sejarah kawasan Eropa mencakup peradaban klasik Yunani–Romawi, Abad Pertengahan, Renaisans dan Revolusi Ilmiah, Revolusi Industri, pembentukan negara bangsa, dua Perang Dunia abad ke-20, hingga proses integrasi ekonomi dan perdamaian kawasan modern.';
  }
  if (kw.includes('afrika')) {
    return 'Benua Afrika memiliki lintasan sejarah manusia purba paling tua, peradaban klasik sepanjang Nil, Aksum, Mali, Songhai, serta perdagangan trans-Sahara dan Samudra Hindia, sebelum mengalami pemetaan batas kolonial pada abad ke-19 dan gelombang kemerdekaan bangsa-bangsa Afrika khususnya pada dekade 1950–1970-an.';
  }
  if (kw.includes('amerika') || kw.includes('karibia')) {
    return 'Wilayah Benua Amerika awalnya dihuni peradaban-peradaban pribumi maju seperti Maya, Aztek, Inka, dan ratusan suku adat sebelum kedatangan penjelajah Eropa pasca-1492, masa kolonialisme trans-Atlantik, dan gelombang revolusi kemerdekaan republik-republik Amerika pada abad ke-18–20.';
  }
  if (kw.includes('oseania') || kw.includes('pasifik')) {
    return 'Kepulauan Oseania memiliki tradisi navigasi laut jarak jauh luar biasa dari para pelaut Polinesia, Melanesia, dan Mikronesia maupun masyarakat adat Australia sejak puluhan ribu tahun lalu, sebelum berinteraksi dengan pelayaran Eropa dan membentuk negara-negara kepulauan berdaulat modern di Samudra Pasifik.';
  }
  return 'Pembentukan wilayah berdaulat ini melalui tahapan sejarah permukiman awal, interaksi budaya-dagang lintas kawasan, serta penetapan konstitusi dan batas kenegaraan modern yang diakui komunitas internasional.';
}

function buildBotanicalOrZoologicalHistory(
  item: ArticleCatalogItem,
  subtype: 'flora' | 'fauna' | 'fungi'
): string {
  const wiki = item.wikiMeta!;
  const combined = `${item.title} ${item.summary} ${wiki.habitat} ${wiki.distribution} ${wiki.ecologyAndRole}`.toLowerCase();
  const usesNotes: string[] = [];

  if (subtype === 'flora') {
    if (/(kayu|jati|ulin|merbau|mahoni|eboni|sonokeling|pertukangan|perahu|bangunan|bambu|rotan)/.test(combined)) {
      usesNotes.push(
        'Dalam sejarah budaya material dan arsitektur Nusantara maupun dunia, jenis tumbuhan berkayu/berserat ini bernilai tinggi sebagai bahan bangunan tahan cuaca, pembuatan perahu tradisional, perkakas rumah tangga, atau alat musik rakyat.'
      );
    }
    if (/(pangan|buah|sayur|umbi|serealia|padi|jagung|gandum|sagu|biji|karbohidrat|rempah|bumbu)/.test(combined)) {
      usesNotes.push(
        'Secara historis agrobotani, spesies ini merupakan bagian penting dari sejarah domestikasi pangan, jalur perdagangan rempah Nusantara–dunia, atau sumber cadangan kalori dan nutrisi masyarakat agraris lintas generasi.'
      );
    }
    if (/(obat|jamu|herbal|alkaloid|artemisinin|kina|aspirin|antimalaria|fitofarmaka)/.test(combined)) {
      usesNotes.push(
        'Dalam sejarah etnofarmakologi dan kedokteran modern, senyawa metabolit sekundernya telah lama dicatat dalam naskah pengobatan tradisional maupun diisolasi di laboratorium sebagai cikal bakal obat standar.'
      );
    }
    if (/(racun|beracun|toksik|getah iritan|rengas|upas|kecubung)/.test(combined)) {
      usesNotes.push(
        'Dalam catatan sejarah botani maupun toksikologi hutan, sifat racun alaminya membuat spesies ini dikenali secara ketat dalam pengetahuan rimba masyarakat adat agar terhindar dari salah konsumsi maupun kontak getah berbahaya.'
      );
    }
    if (usesNotes.length === 0) {
      usesNotes.push(
        `Sebagai takson tumbuhan bernama ilmiah ${wiki.latinName}, spesies ini diklasifikasikan menggunakan sistem tata nama ganda (binomial nomenclature) sejak era botanis Swedia Carl Linnaeus pada abad ke-18 dan didokumentasikan dalam spesimen herbarium untuk memetakan flora kawasan ${wiki.distribution}.`
      );
    }
  } else if (subtype === 'fauna') {
    if (/(wallace|endemik|sulawesi|papua|komodo|maluku|kalimantan|sumatra|jawa|bali|nusantara)/.test(combined)) {
      usesNotes.push(
        'Sejarah ilmu biogeografi mencatat kawasan Nusantara berperan sangat menentukan: penelitian lapangan naturalis abad ke-19 (termasuk Alfred Russel Wallace di Kepulauan Nusantara tahun 1854–1862) menyingkap garis pemisah evolusi fauna Paparan Sunda, zona peralihan Wallacea, dan Paparan Sahul.'
      );
    }
    if (/(domestik|ternak|kuda|sapi|domba|kambing|anjing|kucing|unggas|budidaya|ikan ekonomis)/.test(combined)) {
      usesNotes.push(
        'Dalam sejarah peradaban manusia, kerabat maupun ras hewan ini memiliki riwayat panjang domestikasi, pemuliaan sifat unggul, atau budidaya pangan sumber protein bagi komunitas maritim dan agraris.'
      );
    }
    if (/(berbisa|racun|karnivora|predator|hama|vektor penyakit)/.test(combined)) {
      usesNotes.push(
        'Secara zoologi historis dan ekologi lapangan, interaksi spesies ini dengan manusia terutama berkaitan dengan perannya menjaga keseimbangan populasi mangsa alami serta perlunya pemahaman jarak aman medis terhadap potensi bahaya fisiknya.'
      );
    }
    if (usesNotes.length === 0) {
      usesNotes.push(
        `Dalam sejarah ilmu zoologi dan taksonomi modern (${wiki.latinName}, famili ${wiki.family}), deskripsi ilmiahnya memadukan anatomi perbandingan, pengamatan perilaku di habitat asli (${wiki.habitat}), serta pemetaan persebaran alami.`
      );
    }
  } else {
    usesNotes.push(
      'Dalam sejarah biologi, kelompok Fungi sempat dikelompokkan sebagai tumbuhan sebelum ilmu mikologi dan genetika modern abad ke-20 membuktikan bahwa jamur membentuk kerajaan tersendiri dengan dinding sel kitin serta sifat heterotrof pengurai/simbion.'
    );
    if (/(pangan|ragi|fermentasi|penisilin|obat|jamu|shiitake|tempe)/.test(combined)) {
      usesNotes.push(
        'Berbagai spesies jamur telah mendampingi sejarah peradaban manusia ribuan tahun melalui proses fermentasi pangan, budidaya cendawan, hingga penemuan antibiotik penyelamat nyawa di abad ke-20.'
      );
    } else if (/(beracun|mematikan|amanita|toksin|mikotoksin)/.test(combined)) {
      usesNotes.push(
        'Catatan sejarah mikologi dan toksikologi klinis mendokumentasikan pentingnya identifikasi presisi spora, cincin batang, dan cawan basal guna mencegah keracunan fatal akibat kemiripan jamur liar beracun dengan jamur pangan.'
      );
    }
  }

  return `Sejarah Taksonomi, Penemuan Ilmiah & Interaksi Manusia: ${usesNotes.join(' ')}`;
}

/**
 * Menjaga total panjang kata artikel selalu efisien, bernas, dan tidak melampaui batas 4.000 kata.
 */
export function enforceMaxWordCount(paragraphs: string[], maxWords = 3800): string[] {
  let wordCount = 0;
  const result: string[] = [];
  for (const p of paragraphs) {
    const words = p.trim().split(/\s+/).filter(Boolean);
    if (wordCount + words.length <= maxWords) {
      result.push(p);
      wordCount += words.length;
    } else {
      const remaining = Math.max(0, maxWords - wordCount);
      if (remaining > 25) {
        result.push(`${words.slice(0, remaining).join(' ')}...`);
      }
      break;
    }
  }
  return result;
}

function getFactValue(
  facts: { label: string; value: string }[] | undefined,
  patterns: RegExp
): string | undefined {
  if (!facts) return undefined;
  return facts.find((f) => patterns.test(f.label))?.value;
}

export function buildDeepWhatIsOrWhoIsContent(
  item: ArticleCatalogItem,
  cat: CategoryMeta,
  cls: ArticleClassificationResult
): {
  learningObjectives: string[];
  basicExplanation: string[];
  mistakesToAvoid: string[];
  safetyWarnings: string[];
  emergencyAction: string;
  indonesiaTips: string[];
} {
  const subtype = cls.entitySubtype;
  const wiki = item.wikiMeta;
  const facts = item.domainFacts;
  const titleLower = item.title.toLowerCase();

  // 1) WHO IS (Tokoh Dunia, Ilmuwan, Penemu, Pemimpin, Pahlawan Nasional)
  if (cls.articleType === 'WHO_IS' || subtype === 'person') {
    const bidang = getFactValue(facts, /bidang|peran|disiplin/i);
    const wilayah = getFactValue(facts, /wilayah|lokasi|asal/i);
    const kontribusi = getFactValue(facts, /kontribusi|karya|penemuan|prestasi/i);
    const warisan = getFactValue(facts, /warisan|dampak|pengaruh/i);
    const tahun = item.dataYear ?? getFactValue(facts, /periode|tahun|masa/i);
    const curated = findCuratedFigure(titleLower);

    const learningObjectives = [
      `Mengenal biografi historis dan latar belakang zaman ${item.title}${bidang ? ` dalam bidang ${bidang}` : ''}.`,
      'Memahami temuan ilmiah, karya, gagasan utama, dan cara kerja terobosan yang dihasilkannya secara faktual.',
      'Menelaah perjalanan hidup, tantangan zaman, serta warisan jangka panjang tokoh tersebut hingga masa kini.',
    ];

    const rawParagraphs: string[] = [
      `Identitas Tokoh & Disiplin Keilmuan: ${item.title} adalah tokoh bersejarah yang tercatat dalam kategori ${cat.name}${bidang ? ` pada bidang ${bidang}` : ''}. ${item.summary}`,
      curated
        ? `Sejarah Hidup & Konteks Zaman: ${curated.eraHistory}${wilayah ? ` Pusat aktivitasnya berkaitan erat dengan wilayah ${wilayah}.` : ''}`
        : `Sejarah Hidup & Konteks Zaman: ${describeEraFromTitleOrYear(item.title, tahun)} ${wilayah ? `Wilayah pengabdian atau risetnya terhubung dengan ${wilayah}. ` : ''}${item.conceptDefinition ? item.conceptDefinition : 'Keputusan dan pencapaiannya tidak lahir dari ruang hampa, melainkan dibentuk oleh persoalan nyata masyarakat, keterbatasan alat pada eranya, serta tradisi intelektual maupun perjuangan rakyat di lingkungannya.'}`,
      curated
        ? `Temuan, Karya Kunci & Terobosan Utama: ${curated.discoveriesAndWorks}${kontribusi ? ` Ringkasan catatan kontribusi katalog: ${kontribusi}.` : ''}`
        : `Temuan, Karya Kunci & Terobosan Utama: ${kontribusi ? `Berdasarkan catatan terverifikasi, kontribusi atau penemuan intinya meliputi: ${kontribusi}.` : `Gagasan, metode, dan tindakan terukurnya membuka pemahaman baru dalam disiplin ${bidang ?? cat.name}.`} Terobosan ini penting dipahami bukan sekadar sebagai nama tokohnya, melainkan pada prinsip kerja atau gagasan nyata yang dapat diuji dan dipelajari ulang.`,
      `Konteks Bukti, Uji Coba & Tantangan Sejarah: Dalam historiografi ilmu pengetahuan dan sejarah kebangsaan, setiap karya besar tokoh selalu melalui proses panjang—mulai dari pencatatan naskah, eksperimen berulang, kritik rekan sezaman, hingga ujian krisis sosial-politik. ${facts && facts.length > 0 ? `Parameter fakta terindeks untuk tokoh ini mencatat: ${facts.map((f) => `${f.label} (${f.value})`).join('; ')}.` : `Topik ini bertaut erat dengan kata kunci ${item.keywords.join(', ')}.`}`,
      curated
        ? `Warisan Historis & Dampak Hingga Masa Kini: ${curated.legacyNote}${warisan ? ` ${warisan}` : ''}`
        : `Warisan Historis & Dampak Hingga Masa Kini: ${warisan ? `Dampak jangka panjangnya tercatat sebagai berikut: ${warisan}` : `Keteladanan, karya tulis, dan warisan keilmuannya terus menjadi rujukan dalam sejarah serta pendidikan generasi berikutnya.`}`,
      `Catatan Kritis Membaca Biografi Sejarah: Kajian biografi yang sehat selalu memisahkan fakta primer (tanggal terverifikasi, hak paten, karya tulis asli, naskah proklamasi/riset) dari anekdot populer atau legenda lisan yang belum teruji silang antar-arsip.`,
    ];

    const mistakesToAvoid = [
      `Mengutip tahun kelahiran, tahun peristiwa, atau klaim penemuan ${item.title} dari kutipan media sosial tanpa memeriksa naskah biografi resmi.`,
      'Menilai langkah atau hasil riset tokoh masa lampau tanpa memperhitungkan keterbatasan instrumen, kondisi politik, dan pengetahuan zamannya.',
      'Mencampuradukkan riwayat hidup pribadi tokoh dengan nama satuan fisika, teori, atau lokasi yang sekadar memakai namanya sebagai penghormatan.',
    ];

    const indonesiaTips = cls.includeIndonesiaTips
      ? [
          `Dalam sejarah kebangsaan dan pendidikan Indonesia, arsip mengenai ${item.title} terdokumentasi di Perpustakaan Nasional RI, Arsip Nasional (ANRI), Museum Kebangkitan Nasional, serta literatur resmi Pahlawan Nasional atau sejarah sains Indonesia.`,
          'Mempelajari konteks geografis asal daerah dan jejaring perjuangan lintas pulau membantu memahami mengapa gagasan persatuan maupun inovasi tokoh Nusantara berkembang unik dibanding negara lain.',
        ]
      : [];

    return {
      learningObjectives,
      basicExplanation: enforceMaxWordCount(rawParagraphs, 3800),
      mistakesToAvoid,
      safetyWarnings: [],
      emergencyAction: '',
      indonesiaTips,
    };
  }

  // 2) WHAT IS — COUNTRY (Negara Berdaulat)
  if (subtype === 'country') {
    const ibuKota = getFactValue(facts, /ibu kota/i);
    const kawasan = getFactValue(facts, /kawasan|benua|wilayah/i);
    const bahasa = getFactValue(facts, /bahasa/i);
    const mataUang = getFactValue(facts, /mata uang/i);
    const populasi = getFactValue(facts, /populasi|penduduk/i);
    const luas = getFactValue(facts, /luas/i);
    const pemerintahan = getFactValue(facts, /pemerintahan|sistem/i);
    const curatedCountry = findCuratedCountry(titleLower);

    const learningObjectives = [
      `Memahami identitas resmi, ibu kota (${ibuKota ?? 'sesuai tabel negara'}), serta letak geografis ${item.title} di ${kawasan ?? 'peta dunia'}.`,
      'Mengenali latar belakang sejarah pembentukan negara, tradisi budaya, dan karakter bentang alamnya.',
      'Membaca parameter terverifikasi mengenai tata negara, bahasa, mata uang, dan skala wilayahnya secara objektif.',
    ];

    const rawParagraphs: string[] = [
      `Profil Resmi, Ibu Kota & Posisi Geografis: ${item.title} merupakan negara berdaulat atau wilayah entitas resmi dalam ensiklopedia geografi dunia.${ibuKota ? ` Ibu kota dan pusat pemerintahannya berada di ${ibuKota}.` : ''}${kawasan ? ` Secara geografis wilayahnya terletak di ${kawasan}.` : ''} ${item.summary}`,
      curatedCountry
        ? `Sejarah Pembentukan Negara & Lintasan Peradaban: ${curatedCountry.historyAndFormation}`
        : `Sejarah Pembentukan Negara & Konteks Regional: ${getRegionalCountryHistory(kawasan)} Dalam konteks tersebut, perkembangan ${item.title} dibentuk oleh interaksi rute perdagangan regional, dinamika pembentukan kedaulatan modern, serta keberagaman komunitas di wilayahnya.`,
      curatedCountry
        ? `Bentang Alam, Geografi Fisik & Kondisi Iklim: ${curatedCountry.geographyAndSociety}${item.conceptDefinition ? ` ${item.conceptDefinition}` : ''}`
        : `Bentang Alam, Geografi Fisik & Kondisi Iklim: ${item.conceptDefinition ? item.conceptDefinition : `Topografi, ketersediaan sumber air tawar, iklim kawasan ${kawasan ?? ''}, serta akses pesisir atau pegunungan ${item.title} menentukan pola persebaran permukiman, jenis pertanian pangan utama, serta kerentanan maupun ketahanan lingkungannya.`}`,
      `Tata Pemerintahan, Bahasa, Mata Uang & Data Terverifikasi: ${pemerintahan ? `Bentuk tata kelola negaranya adalah ${pemerintahan}. ` : ''}${bahasa ? `Bahasa resmi atau bahasa utama masyarakatnya meliputi ${bahasa}. ` : ''}${mataUang ? `Mata uang resmi yang beredar adalah ${mataUang}. ` : ''}${luas ? `Luas wilayah terindeks: ${luas}. ` : ''}${populasi ? `Populasi terdata: ${populasi}${item.dataYear ? ` (acuan ${item.dataYear})` : ''}.` : 'Rincian luas dan demografi mengikuti data sensus nasional resmi serta rujukan geografi PBB tanpa angka perkiraan liar.'}`,
      `Keterkaitan Sumber Daya, Budaya & Ketahanan Wilayah: Setiap negara mengembangkan strategi ketahanan pangan, energi, dan infrastruktur sesuai geografi alaminya—baik berbasis pelayaran kepulauan, pertanian lembah sungai, kehutanan tropis, maupun rekayasa energi terbarukan di wilayah bercuaca ekstrem.`,
      `Cara Memanfaatkan Profil Negara Secara Komparatif: Gunakan daftar fakta di tabel bawah untuk membandingkan bahasa, mata uang, ibu kota, dan karakter geofisik ${item.title} dengan negara tetangga pada kawasan yang sama.`,
    ];

    const mistakesToAvoid = [
      `Tertukar antara ibu kota administratif (${ibuKota ?? 'pusat pemerintahan'}) dengan kota pelabuhan atau pusat komersial terbesar negara tersebut apabila keduanya berbeda.`,
      'Mengutip data jumlah penduduk tanpa mencantumkan tahun acuan sensus atau membandingkan luas daratan dengan luas total termasuk zona maritim.',
      'Menyamakan kondisi iklim satu kota wisata dengan keseluruhan bentang iklim di seluruh wilayah negara.',
    ];

    const indonesiaTips = cls.includeIndonesiaTips
      ? [
          'Sebagai negara kepulauan terbesar dunia yang berada di jalur khatulistiwa, Selat Malaka, serta pertemuan tiga lempeng tektonik utama, ketahanan wilayah Indonesia sangat bertumpu pada kelancaran logistik antarpulau, mitigasi bencana hidrometeorologi–geologi, dan pelestarian kedaulatan maritim.',
          'Pemahaman pembagian 38 provinsi dan 3 zona waktu (WIB, WITA, WIT) menjadi dasar penting literasi geografi dan koordinasi tanggap darurat nasional.',
        ]
      : [];

    return {
      learningObjectives,
      basicExplanation: enforceMaxWordCount(rawParagraphs, 3800),
      mistakesToAvoid,
      safetyWarnings: [],
      emergencyAction: '',
      indonesiaTips,
    };
  }

  // 3) WHAT IS — CAPITAL / LOCATION
  if (subtype === 'capital' || subtype === 'location') {
    const lokasi = getFactValue(facts, /negara|kawasan|letak|provinsi|wilayah/i);
    const populasi = getFactValue(facts, /populasi|penduduk/i);
    const karakter = getFactValue(facts, /geografi|ketinggian|bentang|peran|status/i);
    const isNaturalLandmark = /(gunung|kaldera|kawah|sungai|danau|selat|laut|samudra|taman nasional|palung|pulau|lembah|pegunungan)/.test(
      `${titleLower} ${cat.name.toLowerCase()}`
    );

    const learningObjectives = [
      `Mengenal letak geografis, cakupan wilayah, dan identitas resmi ${item.title}.`,
      `Memahami sejarah terbentuknya (sejarah kota/permukiman atau proses geologis pembentukannya) serta ciri alam utamanya.`,
      'Menelaah fungsi strategis, ekologi, serta kerentanan lingkungan wilayah tersebut secara faktual.',
    ];

    const rawParagraphs: string[] = [
      `Identitas Wilayah & Letak Geografis: ${item.title} adalah ${subtype === 'capital' ? 'ibu kota dan pusat pemerintahan strategis' : isNaturalLandmark ? 'bentang alam geografis atau kawasan konservasi penting' : 'kota atau wilayah geografis bersejarah'}${lokasi ? ` yang berada di ${lokasi}` : ''}. ${item.summary}`,
      isNaturalLandmark
        ? `Sejarah Pembentukan Geologis & Ekologis: Secara ilmiah, bentang alam seperti ${item.title} terbentuk melalui proses jangka panjang geodinamika Bumi—seperti pengangkatan tektonik, aktivitas vulkanik, erosi aliran sungai, atau isolasi permukaan air laut—yang kemudian menciptakan relung ekologi unik serta memengaruhi permukiman manusia di sekitarnya.`
        : `Sejarah Perkembangan Kota & Tata Ruang: Pertumbuhan ${item.title} berkaitan erat dengan posisi strategis jalur niaga darat maupun perairan, sejarah pengesahan administratif, serta perkembangan fungsi budaya, pendidikan, dan pemerintahan dari masa ke masa.`,
      `Kondisi Topografi, Iklim Mikro & Data Terindeks: ${item.conceptDefinition ? `${item.conceptDefinition} ` : ''}${karakter ? `Karakter geografis tercatat mencakup: ${karakter}. ` : ''}${populasi ? `Skala demografi/wilayah terdata: ${populasi}${item.dataYear ? ` (${item.dataYear})` : ''}. ` : ''}Pemahaman ketinggian elevasi, daerah aliran sungai, dan pola angin musiman di kawasan ini sangat penting bagi pemetaan lapangan.`,
      `Peran Strategis, Ekonomi & Konservasi: Selain menjadi titik orientasi utama peta geografi dan navigasi wilayah, ${item.title} menopang keterhubungan sosial-ekonomi atau fungsi ekologis pengatur tata air, keanekaragaman hayati, dan warisan budaya lokal.`,
      `Rujukan Peta & Akurasi Pengamatan: Dalam studi geografi maupun perencanaan perjalanan, selalu bedakan batas administratif inti dengan kawasan penyangga sekitarnya serta rujuk data resmi instansi geospasial dan meteorologi setempat.`,
    ];

    const mistakesToAvoid = [
      'Menyamakan batas wilayah administratif resmi kota inti dengan luas kawasan metropolitan/aglomerasi di sekelilingnya.',
      'Mengutip angka ketinggian puncak, kedalaman palung, panjang sungai, atau populasi tanpa menyertakan tahun pengukuran atau sumber acuan resmi.',
    ];

    const safetyWarnings = cls.includeSafetySection
      ? [
          `PERINGATAN GEOGRAFIS & BAHAYA ALAM (${item.title}): Kawasan gunung api aktif, kaldera, pantai rawan tsunami, atau zona sesar aktif dapat mengalami peningkatan aktivitas geologi maupun cuaca ekstrem sewaktu-waktu. Patuhi radius aman dan pantau status resmi PVMBG/BMKG/USGS.`,
        ]
      : [];

    const indonesiaTips = cls.includeIndonesiaTips
      ? [
          `Dalam pemetaan geografi Nusantara, pemahaman karakter ${item.title} perlu memperhatikan musim hujan–kemarau monsun, topografi kepulauan, serta rujukan resmi Badan Informasi Geospasial (BIG), BMKG, dan PVMBG.`,
        ]
      : [];

    return {
      learningObjectives,
      basicExplanation: enforceMaxWordCount(rawParagraphs, 3800),
      mistakesToAvoid,
      safetyWarnings,
      emergencyAction: cls.includeSafetySection
        ? 'Pantau status aktivitas resmi (PVMBG/MAGMA Indonesia/USGS), ikuti rambu jalur evakuasi, dan jangan memasuki radius terlarang saat status kewaspadaan meningkat.'
        : '',
      indonesiaTips,
    };
  }

  // 4) WHAT IS — FLORA / FAUNA / FUNGI
  if (subtype === 'flora' || subtype === 'fauna' || subtype === 'fungi') {
    const kingdomLabel =
      subtype === 'fungi' ? 'jamur (Fungi)' : subtype === 'fauna' ? 'satwa (Animalia)' : 'tumbuhan (Plantae)';

    const learningObjectives = wiki
      ? [
          `Mengenali identitas ilmiah lengkap ${wiki.commonName} (${wiki.latinName}) dari famili ${wiki.family}, ordo ${wiki.order}, kelas ${wiki.className}.`,
          `Memahami sejarah taksonomi dan hubungannya dengan manusia, ciri morfologi kunci (${wiki.identifyingTraits}), serta adaptasi habitatnya.`,
          `Mengetahui peran ekologis dan status konservasi resmi (${wiki.conservationStatus}) beserta prinsip pelestariannya.`,
        ]
      : [
          `Memahami identitas biologis dan posisi klasifikasi "${item.title}" dalam kelompok ${kingdomLabel}.`,
          'Mengenali sejarah kajian, ciri morfologi pembeda, habitat alami, dan peran ekosistemnya.',
          'Menghindari kesalahan identifikasi terhadap spesies mirip di lapangan serta memahami kaidah konservasi.',
        ];

    const rawParagraphs: string[] = wiki
      ? [
          `Identitas Ilmiah, Klasifikasi Taksonomi & Morfologi Utama: ${wiki.commonName} (nama ilmiah binomial: ${wiki.latinName}) tergolong dalam kerajaan ${wiki.kingdom}, divisi/filum ${wiki.divisionOrPhylum}, kelas ${wiki.className}, ordo ${wiki.order}, famili ${wiki.family}, dan genus ${wiki.genus}. Ciri morfologi kunci yang membedakannya di lapangan meliputi: ${wiki.identifyingTraits}. ${item.summary}`,
          buildBotanicalOrZoologicalHistory(item, subtype),
          `Habitat Alami, Relung Ekologi & Peta Persebaran: Secara alami, ${wiki.commonName} beradaptasi menempati habitat berupa ${wiki.habitat} dengan rentang wilayah persebaran mencakup ${wiki.distribution}. Faktor ketinggian tempat, kelembapan, suhu, tipe tanah atau substrat perairan, dan struktur tutupan vegetasi sangat memengaruhi kelestarian populasinya.`,
          `Fisiologi, Adaptasi Biologis & Perilaku Alami: ${item.conceptDefinition ? `${item.conceptDefinition} ` : ''}${subtype === 'flora' ? 'Sebagai organisme autotrof fotosintetik, tumbuhan ini memanfaatkan pigmen hijau daun, jaringan pembuluh air-hara, serta mekanisme penyerbukan dan pemencaran biji yang khas pada familinya.' : subtype === 'fauna' ? 'Sebagai organisme heterotrof bergerak aktif, satwa ini mengandalkan adaptasi anatomi gerak, indra penciuman-penglihatan-pendengaran, serta pola mencari pakan dan perkembangbiakan yang selaras dengan relung ekologinya.' : 'Sebagai anggota kerajaan Fungi yang berdinding sel kitin tanpa klorofil, spesies ini memperoleh nutrisi dengan menguraikan bahan organik atau bersimbiosis erat dengan akar tanaman maupun substrat lembap.'}`,
          `Peran Ekosistem & Keseimbangan Rantai Makanan: Dalam jejaring kehidupan ekosistem aslinya, spesies ini ${wiki.ecologyAndRole}. Kehilangan satu spesies kunci kerap menimbulkan efek berantai terhadap penyerbuk, penyebar biji, pengendalian populasi mangsa atau hama, dan kesuburan humus tanah.`,
          `Status Konservasi, Ancaman Nyata & Etika Pengamatan: Status perlindungannya tercatat sebagai ${wiki.conservationStatus}. Upaya konservasi paling efektif mengutamakan perlindungan keutuhan habitat alami, penghentian perburuan atau penebangan liar, serta pengamatan lapangan berjarak aman tanpa mengganggu perilaku alami spesies.`,
        ]
      : [
          `Identitas Biologis & Klasifikasi: ${item.title} adalah entri pengetahuan ensiklopedis mengenai ${kingdomLabel} dalam kategori ${cat.name}. ${item.summary}`,
          `Sejarah Kajian & Interaksi dengan Manusia: Pengetahuan mengenai ${kingdomLabel} ini berkembang dari kearifan pengenalan lapangan masyarakat lokal dan tradisi botani/zoologi deskriptif hingga studi ekologi modern yang menelaah manfaat pangan, obat, kayu, maupun peran keseimbangan ekosistemnya.`,
          `Habitat, Persebaran & Peran Ekologis: ${item.conceptDefinition ? item.conceptDefinition : `Kelompok ${kingdomLabel} yang dibahas menempati relung lingkungan spesifik dan berperan vital sebagai produsen primer, penyerbuk, pemangsa alami pengendali populasi, atau dekomposer pengurai bahan organik.`}`,
          `Identifikasi Cermat & Prinsip Konservasi: Pengamatan lapangan wajib memeriksa lebih dari satu ciri fisik (struktur daun/bunga, sisik/paruh/gigi, spora, serta habitat asli) agar tidak tertukar dengan spesies lain yang beracun atau dilindungi.`,
        ];

    const mistakesToAvoid = [
      wiki
        ? `Mengidentifikasi ${wiki.commonName} hanya berdasarkan nama daerah setempat atau warna luar tanpa memverifikasi ciri khasnya (${wiki.identifyingTraits}).`
        : 'Mengidentifikasi tumbuhan, jamur, atau satwa hanya berdasarkan kemiripan warna sepintas tanpa memeriksa ciri morfologi lengkap dan habitatnya.',
      'Menganggap seluruh spesies dalam satu famili atau genus otomatis memiliki sifat aman, tidak beracun, atau perilaku jinak yang sama.',
      'Mengganggu sarang, memanen berlebihan dari hutan primer, atau melepasliarkan spesies non-asli ke ekosistem baru yang berisiko menjadi invasif.',
    ];

    const safetyWarnings = cls.includeSafetySection
      ? subtype === 'fauna'
        ? [
            `PERINGATAN KESELAMATAN SATWA (${wiki?.commonName ?? item.title}): Spesies ini memiliki potensi bahaya medis atau fisik nyata (bisa, racun kulit, gigitan rahang kuat, sengatan, atau pembawa penyakit zoonosis). Dilarang menyentuh, memprovokasi, atau menangkap tanpa pelatihan dan perlengkapan pelindung resmi.`,
          ]
        : [
            `PERINGATAN TOKSIKOLOGI FLORA/FUNGI (${wiki?.commonName ?? item.title}): Spesies ini mengandung senyawa toksik, getah iritan berbahaya, duri tajam, atau alergen serius. Jangan mencicipi, menghirup asap pembakarannya, atau menyentuh getahnya secara langsung.`,
          ]
      : [];

    const indonesiaTips = cls.includeIndonesiaTips
      ? [
          wiki
            ? `Dalam konteks biogeografi Nusantara (Paparan Sunda, zona peralihan Garis Wallace, hingga Paparan Sahul), keberadaan ${wiki.commonName} pada rentang ${wiki.distribution} selaras dengan perhatian konservasi hayati nasional (KLHK & BRIN).`
            : `Di iklim tropis Indonesia, periksa kesesuaian nama daerah dengan nama ilmiah serta status perlindungan hayati lokal sebelum memanfaatkan atau meneliti spesies pada bahasan "${item.title}".`,
        ]
      : [];

    return {
      learningObjectives,
      basicExplanation: enforceMaxWordCount(rawParagraphs, 3800),
      mistakesToAvoid,
      safetyWarnings,
      emergencyAction: cls.includeSafetySection
        ? subtype === 'fauna'
          ? 'Jika terjadi gigitan, sengatan, atau cedera satwa berbahaya: menjauh ke jarak aman, jangan menyayat/mengisap luka, lakukan imobilisasi atau bilas air bersih sesuai paparan, dan segera bawa ke fasilitas kesehatan darurat.'
          : 'Jika kulit atau mata terkena getah/duri beracun: bilas air bersih mengalir minimal 15 menit tanpa menggosok. Jika tertelan, jangan paksa muntah sembarangan dan segera bawa sampel tumbuhan/jamur ke IGD rumah sakit.'
        : '',
      indonesiaTips,
    };
  }

  // 5) WHAT IS — GLOSSARY TERM (Fokus Penjelasan Istilah yang Dipakai di Artikel)
  if (subtype === 'glossary-term') {
    const bidangIstilah = getFactValue(facts, /bidang|disiplin|ranah/i) ?? cat.name;
    const konteksPakai = getFactValue(facts, /konteks|kaitan|penerapan/i);
    const learningObjectives = [
      `Memahami definisi ilmiah dan arti tepat dari istilah "${item.title}" yang kerap muncul dalam artikel pengetahuan maupun panduan lapangan.`,
      `Mengetahui prinsip kerja, contoh konkret, serta cara penggunaan istilah tersebut dalam disiplin ${bidangIstilah}.`,
      'Membedakan istilah ini dari konsep lain yang sering tertukar dalam bacaan.',
    ];

    const rawParagraphs: string[] = [
      `Definisi Istilah "${item.title}": ${item.summary}`,
      `Penjelasan Ilmiah & Mekanisme Inti: ${item.conceptDefinition ? item.conceptDefinition : `Dalam kajian ${bidangIstilah}, istilah "${item.title}" merujuk pada proses, besaran, sifat, atau fenomena terukur yang digunakan para peneliti dan praktisi lapangan untuk menggambarkan kondisi nyata secara ringkas dan presisi tanpa multitafsir.`}`,
      `Konteks Penggunaan di Artikel Ensiklopedia: ${konteksPakai ? `${konteksPakai} ` : ''}Istilah "${item.title}" dipakai sebagai rujukan silang pada berbagai topik terkait (${item.keywords.join(', ')}) sehingga pembaca dapat langsung memahami maksud kata teknis yang dijumpai saat membaca artikel kesehatan, ekologi, fisika, teknik, kebencanaan, maupun sejarah.`,
      `Pembeda Konsep & Rujukan Fakta: ${facts && facts.length > 0 ? `Ringkasan parameter terkait meliputi ${facts.map((f) => `${f.label}: ${f.value}`).join('; ')}. ` : ''}Memahami batasan makna istilah ini menghindarkan kesalahan interpretasi satuan, skala risiko, ataupun prinsip kerja saat diterapkan di dunia nyata.`,
    ];

    const mistakesToAvoid = [
      `Menyamakan arti populer sehari-hari dengan definisi teknis baku dari istilah "${item.title}" dalam ranah ilmiah.`,
      'Mengabaikan satuan pengukuran, skala waktu, atau prasyarat kondisi saat istilah tersebut muncul dalam panduan praktis atau medis.',
    ];

    const safetyWarnings = cls.includeSafetySection
      ? [
          `CATATAN KESELAMATAN ISTILAH (${item.title}): Istilah ini berkaitan erat dengan mekanisme bahaya medis, toksikologi, radiasi, atau kebencanaan; pahami batas ambang bahayanya sebelum menghadapi kondisi nyata di lapangan.`,
        ]
      : [];

    const indonesiaTips = cls.includeIndonesiaTips
      ? [
          `Dalam literatur ilmiah dan penyuluhan kebencanaan/kesehatan di Indonesia, padanan istilah "${item.title}" digunakan oleh lembaga resmi seperti Kemendikbudristek (KBBI/Glosarium), BRIN, BMKG, dan Kemenkes RI.`,
        ]
      : [];

    return {
      learningObjectives,
      basicExplanation: enforceMaxWordCount(rawParagraphs, 1800),
      mistakesToAvoid,
      safetyWarnings,
      emergencyAction: cls.includeSafetySection
        ? 'Istilah ini bersifat penjelasan konseptual; bila menghadapi kejadian darurat nyata yang terkait, segera ikuti prosedur pertolongan darurat dan hubungi layanan medis/BPBD setempat.'
        : '',
      indonesiaTips,
    };
  }

  // 6) WHAT IS — HISTORY EVENT & GENERAL CONCEPT
  const isHistory = subtype === 'history-event';
  const contextLabel = isHistory
    ? 'sejarah peradaban dan kronologi peristiwa'
    : 'konsep keilmuan dan prinsip pengetahuan terapan';

  const learningObjectives = [
    `Memahami definisi, ruang lingkup, serta latar belakang menyeluruh mengenai "${item.title}" dalam kajian ${contextLabel}.`,
    isHistory
      ? 'Menelusuri kronologi pemicu, aktor kunci, jalannya peristiwa, dan dampaknya terhadap perubahan masyarakat atau ilmu pengetahuan.'
      : 'Menguasai mekanisme ilmiah, prinsip kerja, dan keterkaitan konsep tersebut dengan fenomena nyata maupun teknologi manusia.',
    'Menghindari penyederhanaan keliru atau kutipan fakta yang tidak terverifikasi saat merujuk topik ini.',
  ];

  const rawParagraphs: string[] = [
    `Definisi & Ruang Lingkup Kajian: ${item.title} merupakan entri pengetahuan ensiklopedis dalam kategori ${cat.name}. ${item.summary}`,
    isHistory
      ? `Latar Belakang Sejarah & Akar Penyebab: ${item.conceptDefinition ? item.conceptDefinition : `Peristiwa atau periode sejarah "${item.title}" tumbuh dari pertemuan faktor sosial, ekonomi, kemajuan teknologi, geografi, serta dinamika politik pada zamannya.`} Memahami latar belakang ini mencegah cara pandang sepotong yang mengabaikan sebab akibat jangka panjang.`
      : `Sejarah Perkembangan & Prinsip Ilmiah Dasar: ${item.conceptDefinition ? item.conceptDefinition : `Konsep "${item.title}" dirumuskan melalui akumulasi pengamatan empiris, perumusan matematis atau klasifikasi sistematis, dan pengujian berulang oleh ilmuwan maupun praktisi lintas generasi hingga mencapai konsensus keilmuan modern.`}`,
    `Uraian Fakta Terverifikasi & Parameter Kunci: ${facts && facts.length > 0 ? `Fakta utama terindeks untuk "${item.title}" mencakup: ${facts.map((f) => `${f.label}: ${f.value}`).join('; ')}.` : `Bahasan ini berkaitan erat dengan konsep ${item.keywords.join(', ')} dan menyokong artikel praktis maupun profil tokoh terkait dalam rumpun ${cat.group}.`}`,
    isHistory
      ? `Dampak Jangka Panjang & Pelajaran Hingga Kini: Dampak dari "${item.title}" melampaui batas waktunya sendiri—mengubah peta wilayah, lembaga hukum, perkembangan teknologi, atau kesadaran mitigasi bencana di abad-abad sesudahnya.`
      : `Penerapan Nyata, Batas Keberlakuan & Keterkaitan Lintas Bidang: Pemahaman akurat atas "${item.title}" membantu menghubungkan teori dasar di buku teks dengan cara kerja perangkat teknis, pengamatan alam, dan pengambilan keputusan rasional berbasis bukti.`,
    `Panduan Membaca Kritis & Verifikasi Sumber: Selalu periksa satuan ukur, tahun acuan data${item.dataYear ? ` (katalog ini beracuan ${item.dataYear})` : ''}, serta batas syarat berlakunya suatu hukum atau kronologi sejarah sebelum menarik kesimpulan umum.`,
  ];

  const mistakesToAvoid = [
    `Menggunakan istilah atau kronologi "${item.title}" di luar definisi ilmiah atau konteks sejarahnya yang akurat.`,
    'Mengutip angka, tahun kejadian, atau klaim ilmiah tanpa memeriksa konteks batas berlakunya dan sumber rujukan primer.',
  ];

  const safetyWarnings = cls.includeSafetySection
    ? [
        `PERINGATAN KESELAMATAN KONSEP/FENOMENA (${item.title}): Materi yang dibahas menyangkut fenomena alam berbahaya, bahan berisiko, radiasi, atau penyakit medis yang berdampak nyata pada kesehatan dan keselamatan jiwa.`,
      ]
    : [];

  const indonesiaTips = cls.includeIndonesiaTips
    ? [
        `Dalam konteks Indonesia, pembahasan "${item.title}" berkaitan erat dengan karakter iklim tropis kepulauan serta dokumentasi dan standar rujukan dari lembaga nasional terkait (BRIN, BMKG, BNPB, Kemenkes RI, atau arsip sejarah nasional).`,
      ]
    : [];

  return {
    learningObjectives,
    basicExplanation: enforceMaxWordCount(rawParagraphs, 3800),
    mistakesToAvoid,
    safetyWarnings,
    emergencyAction: cls.includeSafetySection
      ? 'Apabila berhadapan dengan kejadian nyata terkait bahaya yang dijelaskan pada artikel ini, prioritaskan evakuasi ke zona aman dan hubungi layanan darurat 112/119 atau otoritas medis/kebencanaan setempat.'
      : '',
    indonesiaTips,
  };
}
