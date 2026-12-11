import { CategoryMeta } from '../../types/survival';

export interface ExtraCatDef {
  id: number;
  name: string;
  slug: string;
  group:
    | 'Flora'
    | 'Fauna'
    | 'Sains & Literasi'
    | 'Navigasi & Alam'
    | 'Masyarakat & Ekonomi'
    | 'Botani & Medis'
    | 'Energi & Teknik'
    | 'Air & Pangan'
    | 'Konstruksi & Perkakas';
  description: string;
  localImage?: string;
  diagramType?: CategoryMeta['diagramType'];
  requiresSafetyNotice?: boolean;
  isWikiAtlas?: boolean;
}

const RAW_EXTRA_CATS: ExtraCatDef[] = [
  // ============================================================================
  // 441–444: Lanjutan Primata & Burung (Pasangan seri 001 pada #339, #340, #341, #343)
  // ============================================================================
  {
    id: 441,
    name: 'Ensiklopedia Primata Indonesia & Dunia 002',
    slug: 'wiki-primata-indonesia-002',
    group: 'Fauna',
    description: 'Artikel umum induk Kukang (Nycticebus), Orangutan (Pongo), Owa (Hylobatidae), Tarsius (Tarsiidae), tambahan spesies kukang Nusantara-Asia, serta primata dunia.',
    localImage: '/src/assets/images/cat-343-wiki-primata-indonesia.svg',
    requiresSafetyNotice: true,
    isWikiAtlas: true,
  },
  {
    id: 442,
    name: 'Ensiklopedia Burung Pemakan Buah & Biji (Paruh Bengkok, Rangkong) 002',
    slug: 'wiki-burung-pemakan-buah-paruh-bengkok-002',
    group: 'Fauna',
    description: 'Lanjutan paruh bengkok dan frugivora dunia: makaw biru-emas, makaw merah, kakatua raja, betet hijau, burung ara, toucan, dan rangkong Afrika-Asia.',
    localImage: '/src/assets/images/cat-339-wiki-burung-paruh-bengkok.svg',
    isWikiAtlas: true,
  },
  {
    id: 443,
    name: 'Ensiklopedia Burung Endemik Eksotis (Cenderawasih, Merak, Kasuari) 002',
    slug: 'wiki-burung-endemik-eksotis-002',
    group: 'Fauna',
    description: 'Lanjutan burung eksotis dan endemik kepulauan dunia: cenderawasih Wilson, cenderawasih raja, merak biru India, pegar emas, lyrebird Australia, dan quetzal.',
    localImage: '/src/assets/images/cat-340-wiki-burung-cenderawasih-rangkong.svg',
    isWikiAtlas: true,
  },
  {
    id: 444,
    name: 'Ensiklopedia Burung Malam & Pemangsa Nokturnal (Burung Hantu, Cabak, Walet) 002',
    slug: 'wiki-burung-malam-nokturnal-002',
    group: 'Fauna',
    description: 'Lanjutan burung nokturnal dunia: burung hantu bertanduk besar, burung hantu lumbung Eurasia, kiwi cokelat malam, paruh katak Papua, dan walet palem.',
    localImage: '/src/assets/images/cat-341-wiki-burung-malam-hantu-walet.svg',
    isWikiAtlas: true,
  },

  // ============================================================================
  // 445–449: Unsur Kimia Lengkap (118 Unsur) & Ilmu Kimia
  // ============================================================================
  {
    id: 445,
    name: 'Kimia Unsur & Tabel Periodik (Z 81–118) 003',
    slug: 'kimia-unsur-tabel-periodik-003',
    group: 'Sains & Literasi',
    description: 'Unsur kimia berat nomor atom 81 (Talium) hingga 118 (Oganeson), aktinida, unsur sintetis superberat, serta isotop dan alotrop penting.',
    localImage: '/src/assets/images/cat-35-kimia-dasar.svg',
    requiresSafetyNotice: true,
  },
  {
    id: 446,
    name: 'Senyawa Kimia Anorganik, Asam, Basa & Garam Industri',
    slug: 'senyawa-kimia-anorganik-garam-industri',
    group: 'Sains & Literasi',
    description: 'Profil senyawa anorganik utama dunia teknik, pertanian, dan laboratorium lengkap dengan rumus kimia, sifat fisik, dan kegunaan.',
    localImage: '/src/assets/images/cat-35-kimia-dasar.svg',
    requiresSafetyNotice: true,
  },
  {
    id: 447,
    name: 'Kimia Organik, Hidrokarbon, Biokimia & Polimer',
    slug: 'kimia-organik-hidrokarbon-biokimia',
    group: 'Sains & Literasi',
    description: 'Senyawa karbon, alkana-alkena-aromatik, gugus fungsi, biomolekul karbohidrat-protein-lipid, dan polimer sintetik.',
    localImage: '/src/assets/images/cat-35-kimia-dasar.svg',
  },
  {
    id: 448,
    name: 'Hukum Kimia, Stoikiometri, Termokimia & Elektrokimia',
    slug: 'hukum-kimia-stoikiometri-termokimia',
    group: 'Sains & Literasi',
    description: 'Konsep fundamental kimia fisik: ikatan kimia, konsep mol, kinetika reaksi, kesetimbangan, asam-basa, dan sel elektrokimia.',
    localImage: '/src/assets/images/cat-35-kimia-dasar.svg',
  },
  {
    id: 449,
    name: 'Mineralogi, Kristalografi & Batuan Penyusun Kerak Bumi',
    slug: 'mineralogi-kristalografi-batuan-bumi',
    group: 'Navigasi & Alam',
    description: 'Jenis mineral utama, skala kekerasan Mohs, batuan beku, sedimen, metamorf, serta bijih logam bernilai ekonomi dan teknik.',
    localImage: '/src/assets/images/cat-94-mitigasi-erupsi-gunung-api.svg',
  },

  // ============================================================================
  // 450–458: Negara Dunia (195+ Negara), Kota, Gunung, Sungai & Geosains
  // ============================================================================
  {
    id: 450,
    name: 'Negara Berdaulat di Dunia & Ibu Kota (Afrika) 003',
    slug: 'negara-ibu-kota-geografi-dunia-003',
    group: 'Navigasi & Alam',
    description: 'Profil seluruh 54 negara berdaulat di Benua Afrika dari Mesir, Maroko, Nigeria, Kenya hingga Afrika Selatan beserta ibu kota dan geografinya.',
    localImage: '/src/assets/images/cat-22-geografi-dan-cuaca.svg',
  },
  {
    id: 451,
    name: 'Negara Berdaulat di Dunia & Ibu Kota (Amerika & Oseania) 004',
    slug: 'negara-ibu-kota-geografi-dunia-004',
    group: 'Navigasi & Alam',
    description: 'Profil seluruh negara berdaulat di Amerika Utara, Tengah, Karibia, Amerika Selatan, dan Oseania Pasifik beserta ibu kota resminya.',
    localImage: '/src/assets/images/cat-22-geografi-dan-cuaca.svg',
  },
  {
    id: 452,
    name: 'Kota Metropolitan & Pusat Sejarah Dunia 001',
    slug: 'kota-metropolitan-pusat-sejarah-dunia-001',
    group: 'Navigasi & Alam',
    description: 'Profil kota besar dunia di Asia, Timur Tengah, dan Eropa lengkap dengan letak geografis, sejarah, dan perannya.',
    localImage: '/src/assets/images/cat-22-geografi-dan-cuaca.svg',
  },
  {
    id: 453,
    name: 'Kota Metropolitan & Pusat Sejarah Dunia 002',
    slug: 'kota-metropolitan-pusat-sejarah-dunia-002',
    group: 'Navigasi & Alam',
    description: 'Lanjutan kota bersejarah dan pusat budaya-ekonomi di Amerika, Afrika, Oseania, dan Eurasia.',
    localImage: '/src/assets/images/cat-22-geografi-dan-cuaca.svg',
  },
  {
    id: 454,
    name: 'Gunung, Pegunungan & Dataran Tinggi Dunia',
    slug: 'gunung-pegunungan-dataran-tinggi-dunia',
    group: 'Navigasi & Alam',
    description: 'Puncak tertinggi tiap benua, rangkaian pegunungan lipatan dan sesar dunia, dataran tinggi strategis, serta gunung api ikonik.',
    localImage: '/src/assets/images/cat-22-geografi-dan-cuaca.svg',
  },
  {
    id: 455,
    name: 'Gunung & Gunung Api Aktif Indonesia',
    slug: 'gunung-dan-gunung-api-aktif-indonesia',
    group: 'Navigasi & Alam',
    description: 'Profil gunung tertinggi dan gunung api aktif di Sumatra, Jawa, Bali, Nusa Tenggara, Sulawesi, Maluku, dan Papua.',
    localImage: '/src/assets/images/cat-94-mitigasi-erupsi-gunung-api.svg',
  },
  {
    id: 456,
    name: 'Sungai, Danau, Laut & Samudra Dunia',
    slug: 'sungai-danau-laut-samudra-dunia',
    group: 'Navigasi & Alam',
    description: 'Lima samudra dunia, sungai terpanjang dan terbesar tiap benua, danau tektonik/glasial, laut pedalaman, dan palung samudra.',
    localImage: '/src/assets/images/cat-22-geografi-dan-cuaca.svg',
  },
  {
    id: 457,
    name: 'Sungai, Danau, Selat & Pulau Utama Nusantara',
    slug: 'sungai-danau-selat-pulau-nusantara',
    group: 'Navigasi & Alam',
    description: 'Hidrologi sungai utama, danau kaldera dan tektonik, selat pelayaran strategis, laut dalam, dan gugusan pulau utama Indonesia.',
    localImage: '/src/assets/images/cat-111-pemetaan-partisipatif-wilayah.svg',
  },
  {
    id: 458,
    name: 'Geologi, Vulkanologi, Oseanografi & Iklim 002',
    slug: 'geologi-vulkanologi-oseanografi-iklim-002',
    group: 'Navigasi & Alam',
    description: 'Lanjutan ilmu kebumian: lapisan atmosfer, arus laut Arlindo, siklus karbon-nitrogen, paleontologi, stratigrafi, dan dinamika iklim.',
    localImage: '/src/assets/images/cat-22-geografi-dan-cuaca.svg',
  },

  // ============================================================================
  // 459–471: Humaniora, Sejarah, Suku Bangsa, Budaya, Olahraga
  // ============================================================================
  {
    id: 459,
    name: 'Tokoh Dunia, Ilmuwan & Penemu 003',
    slug: 'tokoh-dunia-ilmuwan-penemu-003',
    group: 'Masyarakat & Ekonomi',
    description: 'Lanjutan biografi tokoh dunia: perintis kedokteran, matematika, komputer, eksplorasi, sastra, dan peraih Hadiah Nobel modern.',
    localImage: '/src/assets/images/cat-38-pendidikan-dan-literasi.svg',
  },
  {
    id: 460,
    name: 'Sejarah Dunia & Peradaban Modern 002',
    slug: 'sejarah-dunia-peradaban-modern-002',
    group: 'Sains & Literasi',
    description: 'Zaman Penjelajahan, Pencerahan, Revolusi Ilmiah, Perang Dingin, Dekolonisasi Asia-Afrika, hingga era penjelajahan antariksa dan digital.',
    localImage: '/src/assets/images/cat-109-pengarsipan-dan-pelestarian-dokumen.svg',
  },
  {
    id: 461,
    name: 'Arkeologi, Situs Bersejarah & Naskah Kuno 002',
    slug: 'arkeologi-situs-bersejarah-naskah-kuno-002',
    group: 'Sains & Literasi',
    description: 'Lanjutan arkeologi: prasasti-prasasti kunci Nusantara, manuskrip lontar dan kakawin, peradaban megalitik, serta kota hilang dunia.',
    localImage: '/src/assets/images/cat-109-pengarsipan-dan-pelestarian-dokumen.svg',
  },
  {
    id: 462,
    name: 'Sosiologi, Antropologi & Suku Bangsa Nusantara 002',
    slug: 'sosiologi-antropologi-suku-bangsa-002',
    group: 'Masyarakat & Ekonomi',
    description: 'Profil etnografi suku bangsa besar dan adat Nusantara: Aceh, Batak, Minangkabau, Melayu, Jawa, Sunda, Bali, Dayak, Bugis, Toraja, hingga Papua.',
    localImage: '/src/assets/images/cat-42-organisasi-masyarakat.svg',
  },
  {
    id: 463,
    name: 'Politik, Pemerintahan & Organisasi Internasional 002',
    slug: 'politik-organisasi-internasional-002',
    group: 'Masyarakat & Ekonomi',
    description: 'Lembaga tinggi negara Indonesia, badan-badan khusus PBB (WHO, UNESCO, FAO, UNICEF), ASEAN, Gerakan Non-Blok, dan tata kelola publik.',
    localImage: '/src/assets/images/cat-42-organisasi-masyarakat.svg',
  },
  {
    id: 464,
    name: 'Ekonomi, Keuangan & Perdagangan 002',
    slug: 'ekonomi-keuangan-perdagangan-002',
    group: 'Masyarakat & Ekonomi',
    description: 'Ekonomi pembangunan, koperasi, kedaulatan pangan, sistem perdagangan internasional, pajak, anggaran publik, dan teori ekonomi klasik-modern.',
    localImage: '/src/assets/images/cat-41-ekonomi-mandiri.svg',
  },
  {
    id: 465,
    name: 'Hukum, Hak Asasi & Kriminologi 002',
    slug: 'hukum-hak-asasi-kriminologi-002',
    group: 'Masyarakat & Ekonomi',
    description: 'Lanjutan ilmu hukum: hukum tata negara, hukum laut UNCLOS, hukum lingkungan, konvensi Jenewa, dan peradilan Indonesia.',
    localImage: '/src/assets/images/cat-43-hukum-dan-hak-dasar.svg',
  },
  {
    id: 466,
    name: 'Agama Dunia, Tradisi Spiritual & Mitologi 002',
    slug: 'agama-dunia-tradisi-spiritual-mitologi-002',
    group: 'Sains & Literasi',
    description: 'Tradisi keagamaan dan kepercayaan Nusantara, sejarah rumah ibadah bersejarah, hari besar, serta perbandingan kisah epik dan mitologi dunia.',
    localImage: '/src/assets/images/cat-114-etika-komunitas-dan-resolusi-konflik.svg',
  },
  {
    id: 467,
    name: 'Filsafat, Logika & Etika 002',
    slug: 'filsafat-logika-etika-002',
    group: 'Sains & Literasi',
    description: 'Lanjutan filsafat: filsafat ilmu, bioetika, etika lingkungan, tradisi filsafat Tiongkok-India-Islam, dan pemikiran logika modern.',
    localImage: '/src/assets/images/cat-38-pendidikan-dan-literasi.svg',
  },
  {
    id: 468,
    name: 'Bahasa, Linguistik & Sistem Tulisan 002',
    slug: 'bahasa-linguistik-sistem-tulisan-002',
    group: 'Sains & Literasi',
    description: 'Rumpun bahasa Austronesia, bahasa daerah utama Indonesia, bahasa resmi PBB, fonologi, semantik, dan evolusi aksara dunia.',
    localImage: '/src/assets/images/cat-38-pendidikan-dan-literasi.svg',
  },
  {
    id: 469,
    name: 'Sastra, Puisi & Cerita Rakyat 002',
    slug: 'sastra-puisi-cerita-rakyat-002',
    group: 'Sains & Literasi',
    description: 'Sastrawan terkemuka dunia dan Nusantara, cerita rakyat daerah, pantun, hikayat, babad, serta sastra klasik Yunani hingga Timur.',
    localImage: '/src/assets/images/cat-86-pembuatan-kertas-dan-penjilidan.svg',
  },
  {
    id: 470,
    name: 'Seni Rupa, Fotografi & Arsitektur 002',
    slug: 'seni-rupa-fotografi-arsitektur-002',
    group: 'Konstruksi & Perkakas',
    description: 'Motif batik Nusantara, rumah adat 38 provinsi Indonesia, aliran seni lukis dunia, seni pahat, dan sejarah arsitektur bersejarah.',
    localImage: '/src/assets/images/cat-81-pertukangan-kayu-tradisional.svg',
  },
  {
    id: 471,
    name: 'Olahraga, Bela Diri & Olimpiade 002',
    slug: 'olahraga-bela-diri-olimpiade-002',
    group: 'Botani & Medis',
    description: 'Beragam aliran bela diri dunia, cabang atletik dan akuatik Olimpiade, olahraga tradisional Nusantara, dan fisiologi kebugaran.',
    localImage: '/src/assets/images/cat-65-terapi-fisik-dan-pemulihan-cedera.svg',
  },

  // ============================================================================
  // 472–483: Lanjutan Sains, Kedokteran, Komputasi, Teknik, Kuliner Daerah
  // ============================================================================
  {
    id: 472,
    name: 'Psikologi Umum, Perkembangan & Kognitif 002',
    slug: 'psikologi-umum-perkembangan-kognitif-002',
    group: 'Botani & Medis',
    description: 'Lanjutan psikologi: bias kognitif, kecerdasan majemuk, neuropsikologi tidur, motivasi manusia, psikologi sosial, dan regulasi stres.',
    localImage: '/src/assets/images/cat-14-kesehatan-mental.svg',
  },
  {
    id: 473,
    name: 'Anatomi Manusia, Penyakit & Kedokteran 003',
    slug: 'anatomi-manusia-penyakit-kedokteran-003',
    group: 'Botani & Medis',
    description: 'Anatomi sistem endokrin, pancaindra, tulang-otot, serta epidemiologi dan patologi penyakit menular, genetik, dan autoimun.',
    localImage: '/src/assets/images/cat-13-kesehatan-dan-kebersihan.svg',
    requiresSafetyNotice: true,
  },
  {
    id: 474,
    name: 'Farmakologi, Obat Esensial & Nutrisi 002',
    slug: 'farmakologi-obat-esensial-nutrisi-002',
    group: 'Botani & Medis',
    description: 'Profil vitamin, mineral mikro-makro, elektrolit, vaksin utama WHO, obat esensial, serta prinsip keamanan dosis dan interaksi obat.',
    localImage: '/src/assets/images/cat-15-obat-tradisional.svg',
    requiresSafetyNotice: true,
  },
  {
    id: 475,
    name: 'Biologi Sel, Genetika & Evolusi 002',
    slug: 'biologi-sel-genetika-evolusi-002',
    group: 'Flora',
    description: 'Mekanisme mitosis-meiosis, mutasi dan ekspresi gen, epigenetika, bioteknologi CRISPR, filogeni, serta bukti ilmiah evolusi.',
    localImage: '/src/assets/images/cat-36-biologi-dasar.svg',
  },
  {
    id: 476,
    name: 'Mikrobiologi, Bakteri, Virus & Protista 002',
    slug: 'mikrobiologi-bakteri-virus-protista-002',
    group: 'Botani & Medis',
    description: 'Spesies bakteri menguntungkan (probiotik, Rhizobium, Streptomyces), bakteri patogen penting, virus utama, serta mikroba fitoplankton laut.',
    localImage: '/src/assets/images/cat-11-pengenalan-jamur.svg',
    requiresSafetyNotice: true,
  },
  {
    id: 477,
    name: 'Fisika Murni, Kuantum & Astrofisika 003',
    slug: 'fisika-murni-kuantum-astrofisika-003',
    group: 'Sains & Literasi',
    description: 'Fisika partikel Model Standar, mekanika fluida lanjut, termodinamika statistik, relativitas umum, gelombang gravitasi, dan semikonduktor.',
    localImage: '/src/assets/images/cat-37-ilmu-pengetahuan-alam.svg',
  },
  {
    id: 478,
    name: 'Matematika, Kalkulus, Probabilitas & Diskret 003',
    slug: 'matematika-kalkulus-probabilitas-diskret-003',
    group: 'Sains & Literasi',
    description: 'Topologi, kombinatorika, analisis kompleks, transformasi Fourier, persamaan diferensial, teori permainan, dan teorema Bayes.',
    localImage: '/src/assets/images/cat-106-matematika-terapan-lapangan.svg',
  },
  {
    id: 479,
    name: 'Astronomi, Exoplanet & Misi Antariksa 003',
    slug: 'astronomi-exoplanet-misi-antariksa-003',
    group: 'Navigasi & Alam',
    description: 'Satelit-satelit utama planet Tata Surya, planet katai, rasi bintang navigasi, eksoplanet terkenal, nebula, supernova, dan wahana antariksa.',
    localImage: '/src/assets/images/cat-103-navigasi-bintang-belahan-bumi-selatan.svg',
  },
  {
    id: 480,
    name: 'Ilmu Komputer, Algoritma & Rekayasa Perangkat Lunak 003',
    slug: 'ilmu-komputer-algoritma-rekayasa-003',
    group: 'Energi & Teknik',
    description: 'Algoritma pengurutan dan pencarian, struktur data graf-pohon-heap, kompilator, arsitektur mikroservis, komputasi terdistribusi, dan sistem tertanam.',
    localImage: '/src/assets/images/cat-110-jaringan-komputer-lokal-dan-server-offline.svg',
  },
  {
    id: 481,
    name: 'Jaringan Internet, Protokol Web & Keamanan Siber 002',
    slug: 'jaringan-internet-protokol-keamanan-siber-002',
    group: 'Energi & Teknik',
    description: 'Lanjutan jaringan: IPv6, BGP, WebSocket, PWA Service Worker, infrastruktur kunci publik (PKI), otentikasi modern, dan pertahanan malware.',
    localImage: '/src/assets/images/cat-40-komunikasi-dan-informasi.svg',
  },
  {
    id: 482,
    name: 'Teknik Sipil, Mesin, Elektro & Robotika 002',
    slug: 'teknik-sipil-mesin-elektro-robotika-002',
    group: 'Energi & Teknik',
    description: 'Motor listrik, turbin uap-gas, CNC dan manufaktur presisi, sensor industri, sistem kendali PID, serta desain struktur tahan gempa.',
    localImage: '/src/assets/images/cat-25-teknik-dan-mekanika.svg',
  },
  {
    id: 483,
    name: 'Kuliner Tradisional 38 Provinsi Indonesia 003',
    slug: 'kuliner-tradisional-provinsi-indonesia-003',
    group: 'Air & Pangan',
    description: 'Pelengkap kuliner khas dari seluruh provinsi Indonesia: bika ambon, tempoyak, pendap, kerak telor, tahu tek, sate lilit, sei sapi, kaledo, hingga ulat sagu bakar.',
    localImage: '/src/assets/images/cat-09-memasak-off-grid.svg',
  },

  // ============================================================================
  // 484–505: Atlas Mamalia Dunia (Biodiversitas Global)
  // ============================================================================
  { id: 484, name: 'Atlas Mamalia: Canidae, Serigala & Rubah Dunia', slug: 'atlas-mamalia-canidae-dunia', group: 'Fauna', description: 'Taksonomi dan ekologi keluarga anjing liar dunia: serigala abu-abu, rubah merah, fennec, anjing liar Afrika, dingo, dan anjing rakun.', localImage: '/src/assets/images/cat-345-wiki-karnivora-kecil-musang.svg', isWikiAtlas: true },
  { id: 485, name: 'Atlas Mamalia: Felidae, Kucing Besar & Kucing Liar Dunia', slug: 'atlas-mamalia-felidae-dunia', group: 'Fauna', description: 'Profil seluruh kucing besar dan liar dunia: singa, harimau Bengal, macan tutul salju, jaguar, puma, lynx Eurasia, ocelot, dan serval.', localImage: '/src/assets/images/cat-342-wiki-mamalia-besar-nusantara.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 486, name: 'Atlas Mamalia: Beruang, Mustelidae & Rakun Dunia', slug: 'atlas-mamalia-beruang-mustelidae', group: 'Fauna', description: 'Beruang kutub, beruang cokelat grizzly, panda raksasa, beruang madu, wolverine, luak madu (honey badger), dan berang-berang laut.', localImage: '/src/assets/images/cat-345-wiki-karnivora-kecil-musang.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 487, name: 'Atlas Mamalia: Anjing Laut, Singa Laut & Walrus (Pinnipedia)', slug: 'atlas-mamalia-pinnipedia-dunia', group: 'Fauna', description: 'Mamalia laut amfibius dunia: anjing laut harpa, anjing laut macan tutul, singa laut California, gajah laut, dan walrus Arktik.', localImage: '/src/assets/images/cat-348-wiki-mamalia-laut-indonesia.svg', isWikiAtlas: true },
  { id: 488, name: 'Atlas Mamalia: Paus Balin & Paus Bergigi Dunia', slug: 'atlas-mamalia-cetacea-paus-dunia', group: 'Fauna', description: 'Cetacea samudra dunia: paus bungkuk, paus kepala busur, narwhal bertanduk, beluga, paus pilot, dan paus pembunuh (orca).', localImage: '/src/assets/images/cat-348-wiki-mamalia-laut-indonesia.svg', isWikiAtlas: true },
  { id: 489, name: 'Atlas Mamalia: Lumba-Lumba, Pesut & Lembu Laut Dunia', slug: 'atlas-mamalia-lumba-sirenia-dunia', group: 'Fauna', description: 'Lumba-lumba sungai Amazon, lumba-lumba spinner, vaquita langka, harbour porpoise, serta manatee Karibia dan Afrika.', localImage: '/src/assets/images/cat-348-wiki-mamalia-laut-indonesia.svg', isWikiAtlas: true },
  { id: 490, name: 'Atlas Mamalia: Antelop, Gazel & Bovidae Savana Afrika-Asia', slug: 'atlas-mamalia-antelop-bovidae-dunia', group: 'Fauna', description: 'Herbivora pemamah biak savana dan gurun: impala, kudu, eland, gnu (wildebeest), oryx, saiga, chamois, dan nilgai.', localImage: '/src/assets/images/cat-344-wiki-rusa-kijang-herbivora.svg', isWikiAtlas: true },
  { id: 491, name: 'Atlas Mamalia: Kambing Gunung, Domba Liar, Bison & Kerbau', slug: 'atlas-mamalia-kambing-bison-dunia', group: 'Fauna', description: 'Ibex Alpen, bighorn sheep, muskox Arktik, bison Amerika, wisent Eropa, kerbau Afrika, yak Himalaya, dan gaur.', localImage: '/src/assets/images/cat-344-wiki-rusa-kijang-herbivora.svg', isWikiAtlas: true },
  { id: 492, name: 'Atlas Mamalia: Kuda Liar, Zebra, Keledai, Badak & Tapir', slug: 'atlas-mamalia-perissodactyla-dunia', group: 'Fauna', description: 'Ordo berkuku ganjil dunia: kuda Przewalski, zebra Grevy, keledai liar Afrika, badak putih, badak hitam, tapir Baird, dan tapir gunung.', localImage: '/src/assets/images/cat-344-wiki-rusa-kijang-herbivora.svg', isWikiAtlas: true },
  { id: 493, name: 'Atlas Mamalia: Unta, Llama, Babi Hutan & Kuda Nil Dunia', slug: 'atlas-mamalia-unta-suidae-dunia', group: 'Fauna', description: 'Unta Baktria, dromedaris, vikuna, guanako, warthog Afrika, pekaris Amerika, kuda nil kerdil, dan babi sungai merah.', localImage: '/src/assets/images/cat-344-wiki-rusa-kijang-herbivora.svg', isWikiAtlas: true },
  { id: 494, name: 'Atlas Mamalia: Primata Dunia (Lemur, Monyet Dunia Baru & Lama)', slug: 'atlas-mamalia-primata-dunia-atlas', group: 'Fauna', description: 'Kajian mendalam primata Afrika, Madagaskar, dan Amerika Selatan: sifaka, uakari, howler monkey, galago, potto, dan gelada.', localImage: '/src/assets/images/cat-343-wiki-primata-indonesia.svg', isWikiAtlas: true },
  { id: 495, name: 'Atlas Mamalia: Kelelawar Dunia (Pemakan Buah & Mikrochiroptera)', slug: 'atlas-mamalia-kelelawar-dunia', group: 'Fauna', description: 'Spesies kelelawar global termasuk kelelawar vampir Amerika Latin, kelelawar bumbung terbang, kelelawar hidung tapal kuda, dan kelelawar lebah.', localImage: '/src/assets/images/cat-346-wiki-kelelawar-kalong-terbang.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 496, name: 'Atlas Mamalia: Pengerat Besar, Berang-Berang Pohon & Tupai Dunia', slug: 'atlas-mamalia-rodentia-besar-dunia', group: 'Fauna', description: 'Kapibara raksasa Amerika Selatan, beaver Eropa-Amerika, marmot Alpen, chinchilla, tupai merah Eurasia, dan anjing padang rumput.', localImage: '/src/assets/images/cat-347-wiki-mamalia-pengerat-landak.svg', isWikiAtlas: true },
  { id: 497, name: 'Atlas Mamalia: Pengerat Kecil, Tikus Gurun, Hamster & Landak Dunia', slug: 'atlas-mamalia-rodentia-kecil-dunia', group: 'Fauna', description: 'Jerboa pelompat gurun, gerbil, lemming Arktik, hamster liar Suriah, tikus mol telanjang Afrika, dan landak jambul Afrika.', localImage: '/src/assets/images/cat-347-wiki-mamalia-pengerat-landak.svg', isWikiAtlas: true },
  { id: 498, name: 'Atlas Mamalia: Kuskus, Kanguru, Wombat & Marsupial Dunia', slug: 'atlas-mamalia-marsupial-dunia', group: 'Fauna', description: 'Kanguru merah, wallaroo, Tasmanian devil, quokka, wombat berhidung berbulu, opossum Virginia, sugar glider, dan bilby.', localImage: '/src/assets/images/cat-368-wiki-fauna-papua-maluku.svg', isWikiAtlas: true },
  { id: 499, name: 'Atlas Mamalia: Pemakan Serangga, Kungkang, Armadillo & Monotrema', slug: 'atlas-mamalia-xenarthra-monotrema', group: 'Fauna', description: 'Platipus paruh bebek, ekidna moncong pendek, kungkang tiga jari, armadillo sembilan pita, aardvark Afrika, serta trenggiling Afrika-Asia.', localImage: '/src/assets/images/cat-368-wiki-fauna-papua-maluku.svg', isWikiAtlas: true },
  { id: 500, name: 'Atlas Mamalia: Kelinci, Terwelu & Pika Dunia (Lagomorpha)', slug: 'atlas-mamalia-lagomorpha-dunia', group: 'Fauna', description: 'Terwelu Arktik, terwelu Eropa, kelinci gunung, kelinci rawa, dan pika dataran tinggi Himalaya-Amerika Utara.', localImage: '/src/assets/images/cat-369-wiki-satwa-ternak-domestik.svg', isWikiAtlas: true },

  // ============================================================================
  // 501–520: Atlas Burung Dunia (Ornitologi Global)
  // ============================================================================
  { id: 501, name: 'Atlas Burung: Elang, Hering & Rajawali Dunia', slug: 'atlas-burung-elang-hering-dunia', group: 'Fauna', description: 'Burung pemangsa besar dunia: elang harpy Amazon, elang botak Amerika, elang mahkota Afrika, hering berjenggot, dan elang Steller.', localImage: '/src/assets/images/cat-337-wiki-burung-pemangsa-elang.svg', isWikiAtlas: true },
  { id: 502, name: 'Atlas Burung: Alap-Alap, Kestrel & Karacara Dunia', slug: 'atlas-burung-alap-alap-dunia', group: 'Fauna', description: 'Burung famili Falconidae: gyrfalcon Arktik, merlin, kestrel Eurasia, karacara berjambul, alap-alap merah Australia, dan alap-alap kelabu.', localImage: '/src/assets/images/cat-337-wiki-burung-pemangsa-elang.svg', isWikiAtlas: true },
  { id: 503, name: 'Atlas Burung: Bangau, Ibis, Sendok & Flamingo Dunia', slug: 'atlas-burung-bangau-ibis-flamingo', group: 'Fauna', description: 'Burung berkaki jenjang dunia: ibis suci Afrika, sendok Eurasia, bangau shoebill Afrika, bangau jabiru, dan flamingo Karibia.', localImage: '/src/assets/images/cat-336-wiki-burung-air-bangau-kuntul.svg', isWikiAtlas: true },
  { id: 504, name: 'Atlas Burung: Bebek, Angsa & Belibis Dunia (Anseriformes)', slug: 'atlas-burung-bebek-angsa-dunia', group: 'Fauna', description: 'Unggas air renang: itik mallard, angsa bisu, angsa hitam Australia, angsa berkepala garis Himalaya, bebek mandarin, dan itik eider.', localImage: '/src/assets/images/cat-336-wiki-burung-air-bangau-kuntul.svg', isWikiAtlas: true },
  { id: 505, name: 'Atlas Burung: Burung Pantai, Camar & Dara Laut Dunia', slug: 'atlas-burung-pantai-camar-dunia', group: 'Fauna', description: 'Burung pesisir dan migrasi jarak jauh: dara laut Arktik, trinil pemburu, avocet, oystercatcher, camar perak, dan skua.', localImage: '/src/assets/images/cat-336-wiki-burung-air-bangau-kuntul.svg', isWikiAtlas: true },
  { id: 506, name: 'Atlas Burung: Merpati, Tekukur & Perkutut Dunia (Columbiformes)', slug: 'atlas-burung-merpati-tekukur-dunia', group: 'Fauna', description: 'Merpati mahkota Victoria Papua, punai hijau, perkutut jawa, tekukur biasa, merpati Nicobar, dan merpati buah.', localImage: '/src/assets/images/cat-338-wiki-burung-kicau-murai-jalak.svg', isWikiAtlas: true },
  { id: 507, name: 'Atlas Burung: Cekakak, Raja Udang, Meropidae & Hudhud', slug: 'atlas-burung-cekakak-raja-udang', group: 'Fauna', description: 'Kookaburra tertawa Australia, cekakak sungai biru, raja udang belukar, hudhud Eurasia bermahkota bulu, dan tiong-lampu ungu.', localImage: '/src/assets/images/cat-338-wiki-burung-kicau-murai-jalak.svg', isWikiAtlas: true },
  { id: 508, name: 'Atlas Burung: Pelatuk, Takur & Tukang Kayu Dunia (Piciformes)', slug: 'atlas-burung-pelatuk-takur-dunia', group: 'Fauna', description: 'Pelatuk hitam besar Eropa, pelatuk jambul merah, burung penunjuk madu Afrika, takur api Sumatra, dan takur tohtor.', localImage: '/src/assets/images/cat-338-wiki-burung-kicau-murai-jalak.svg', isWikiAtlas: true },
  { id: 509, name: 'Atlas Burung: Kolibri & Walet Dunia (Apodiformes)', slug: 'atlas-burung-kolibri-walet-dunia', group: 'Fauna', description: 'Kolibri lebah terkecil di dunia, kolibri leher rubi, kolibri pedang Andes, walet jarum bertengger cepat, dan tepekong jambul.', localImage: '/src/assets/images/cat-338-wiki-burung-kicau-murai-jalak.svg', isWikiAtlas: true },
  { id: 510, name: 'Atlas Burung: Ayam Hutan, Pegar, Puyuh & Kalkun Dunia', slug: 'atlas-burung-ayam-hutan-pegar-dunia', group: 'Fauna', description: 'Ayam hutan merah leluhur ayam ternak, ayam hutan hijau Jawa, kuau raja Sumatra, pegar perak, kalkun liar Amerika, dan burung gosong.', localImage: '/src/assets/images/cat-340-wiki-burung-cenderawasih-rangkong.svg', isWikiAtlas: true },
  { id: 511, name: 'Atlas Burung: Jenjang, Mandar, Kaki Panjang & Kalkun Padang', slug: 'atlas-burung-jenjang-mandar-dunia', group: 'Fauna', description: 'Jenjang mahkota merah Jepang, jenjang whooping Amerika, mandar besar ungu, tikusan, kalkun padang besar (bustard), dan kagu.', localImage: '/src/assets/images/cat-336-wiki-burung-air-bangau-kuntul.svg', isWikiAtlas: true },
  { id: 512, name: 'Atlas Burung: Penguin & Burung Ratita Tidak Terbang Dunia', slug: 'atlas-burung-penguin-ratita-dunia', group: 'Fauna', description: 'Penguin kaisar, penguin raja, penguin Galapagos khatulistiwa, burung unta Afrika, emu Australia, nandu (rhea) Amerika Selatan, dan tinamou.', localImage: '/src/assets/images/cat-336-wiki-burung-air-bangau-kuntul.svg', isWikiAtlas: true },
  { id: 513, name: 'Atlas Burung: Gagak, Cempala & Burung Pintar Dunia (Corvidae)', slug: 'atlas-burung-gagak-corvidae-dunia', group: 'Fauna', description: 'Gagak Eurasia, gagak Kaledonia Baru pembuat alat, jay biru Amerika, kucica Eurasia, tangkar ongklet Jawa, dan nutcracker.', localImage: '/src/assets/images/cat-338-wiki-burung-kicau-murai-jalak.svg', isWikiAtlas: true },
  { id: 514, name: 'Atlas Burung: Pengicau, Finch, Gereja & Manyar Dunia', slug: 'atlas-burung-pengicau-finch-manyar', group: 'Fauna', description: 'Burung finch Darwin Galapagos, kenari Atlantik, bondol peking, gelatik jawa, manyar penenun sarang, dan robin Eropa.', localImage: '/src/assets/images/cat-338-wiki-burung-kicau-murai-jalak.svg', isWikiAtlas: true },
  { id: 515, name: 'Atlas Burung: Pelikan, Kormoran, Angsa Batu & Cikalang', slug: 'atlas-burung-pelikan-kormoran-dunia', group: 'Fauna', description: 'Pelikan cokelat penyelam, angsa batu berkaki biru Galapagos, gannet utara, pecuk hitam, dan burung tropik ekor pita.', localImage: '/src/assets/images/cat-336-wiki-burung-air-bangau-kuntul.svg', isWikiAtlas: true },
  { id: 516, name: 'Atlas Burung: Kuko, Bubut, Turako & Hoatzin Dunia', slug: 'atlas-burung-kuko-bubut-dunia', group: 'Fauna', description: 'Kuko biasa Eropa parasit sarang, kadalan birah, bubut besar Asia, roadrunner cepat Amerika, turako hijau Afrika, dan hoatzin Amazon.', localImage: '/src/assets/images/cat-338-wiki-burung-kicau-murai-jalak.svg', isWikiAtlas: true },
  { id: 517, name: 'Atlas Burung: Burung Pengicau Tropis (Pitta, Bulbul, Babbler)', slug: 'atlas-burung-pitta-cucak-tropis', group: 'Fauna', description: 'Paok panca warna (Pitta) lantai hutan, merbah cerukcuk, cucak hijau, sikatan biru, kancilan, dan burung namdur pembuat sarang berhias.', localImage: '/src/assets/images/cat-338-wiki-burung-kicau-murai-jalak.svg', isWikiAtlas: true },

  // ============================================================================
  // 518–530: Atlas Reptil & Amfibi Dunia
  // ============================================================================
  { id: 518, name: 'Atlas Reptil: Kura-Kura Darat & Penyu Dunia', slug: 'atlas-reptil-kurakura-penyu-dunia', group: 'Fauna', description: 'Kura-kura Aldabra, kura-kura gurun Afrika sulcata, kura-kura kotak, penyu tempayan, penyu sisik, dan penyu belimbing.', localImage: '/src/assets/images/cat-352-wiki-buaya-penyu-kura.svg', isWikiAtlas: true },
  { id: 519, name: 'Atlas Reptil: Buaya, Aligator, Kaiman & Gavial Dunia', slug: 'atlas-reptil-buaya-aligator-dunia', group: 'Fauna', description: 'Buaya Nil, buaya Amerika, buaya Siam kritis, aligator Tiongkok, kaiman hitam Amazon, dan gavial India bermoncong ramping.', localImage: '/src/assets/images/cat-352-wiki-buaya-penyu-kura.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 520, name: 'Atlas Reptil: Tokek, Bunglon & Kadal Dunia', slug: 'atlas-reptil-tokek-bunglon-kadal', group: 'Fauna', description: 'Tokek leopard, tokek ekor daun Madagaskar, bunglon selubung Yaman, bunglon raksasa Parson, kadal berjumbai Australia, dan gila monster berbisa.', localImage: '/src/assets/images/cat-349-wiki-kadal-biawak-komodo.svg', isWikiAtlas: true },
  { id: 521, name: 'Atlas Reptil: Biawak, Iguana, Agama & Skink Dunia', slug: 'atlas-reptil-biawak-iguana-skink', group: 'Fauna', description: 'Iguana laut Galapagos, iguana badak, kadal duri Moloch, skink lidah biru, kadal Basilisk pelari air, dan biawak savana Afrika.', localImage: '/src/assets/images/cat-349-wiki-kadal-biawak-komodo.svg', isWikiAtlas: true },
  { id: 522, name: 'Atlas Reptil: Ular Boa, Sanca & Ular Tidak Berbisa Dunia', slug: 'atlas-reptil-boa-sanca-kolubrid', group: 'Fauna', description: 'Boa pembelit Amerika, sanca bola Afrika, sanca Burma, ular raja pemakan ular, ular susu, ular rumput Eropa, dan ular jagung.', localImage: '/src/assets/images/cat-350-wiki-ular-tidak-berbisa-sanca.svg', isWikiAtlas: true },
  { id: 523, name: 'Atlas Reptil: Ular Berbisa Elapidae & Viperidae Dunia', slug: 'atlas-reptil-ular-berbisa-dunia', group: 'Fauna', description: 'Mamba hitam Afrika, taipan pedalaman paling berbisa di darat, ular derik diamondback, puff adder, fer-de-lance, dan ular koral.', localImage: '/src/assets/images/cat-351-wiki-ular-berbisa-indonesia.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 524, name: 'Atlas Amfibi: Katak Pohon, Katak Racun & Katak Tropis Dunia', slug: 'atlas-amfibi-katak-tropis-dunia', group: 'Fauna', description: 'Katak pohon bermata merah Kosta Rika, katak kaca tembus pandang, katak panah racun emas, bullfrog Amerika, dan katak Goliath terbesar.', localImage: '/src/assets/images/cat-353-wiki-katak-kodok-amfibi.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 525, name: 'Atlas Amfibi: Kodok, Salamander, Kadal Air & Sesilia', slug: 'atlas-amfibi-kodok-salamander', group: 'Fauna', description: 'Salamander raksasa Tiongkok, salamander api Eropa, olm gua buta, kadal air berjambul, kodok tebu, dan sesilia tak berkaki.', localImage: '/src/assets/images/cat-353-wiki-katak-kodok-amfibi.svg', isWikiAtlas: true },

  // ============================================================================
  // 526–542: Atlas Ikan & Biota Perairan Dunia
  // ============================================================================
  { id: 526, name: 'Atlas Ikan: Ikan Air Tawar Asia, Eropa & Amerika Utara', slug: 'atlas-ikan-tawar-eurasia-amerika', group: 'Fauna', description: 'Ikan mas karper Asia, koi, ikan sturgeon penghasil kaviar, pike utara, bass bermulut besar, rainbow trout, dan lamprey sungai.', localImage: '/src/assets/images/cat-354-wiki-ikan-air-tawar-sungai.svg', isWikiAtlas: true },
  { id: 527, name: 'Atlas Ikan: Ikan Sungai Amazon & Afrika Tropis', slug: 'atlas-ikan-tawar-amazon-afrika', group: 'Fauna', description: 'Arapaima gigas raksasa Amazon, piranha perut merah, belut listrik penghasil 600V, ikan paru-paru Afrika, ikan harimau Goliath, dan discus.', localImage: '/src/assets/images/cat-355-wiki-ikan-endemik-konsumsi.svg', isWikiAtlas: true },
  { id: 528, name: 'Atlas Ikan: Lele, Patin, Belut & Sidat Dunia', slug: 'atlas-ikan-lele-sidat-dunia', group: 'Fauna', description: 'Lele raksasa Mekong, lele wels Eropa, lele berjalan tropis, sidat sungai bermigrasi ke samudra, belut moray terumbu, dan ikan sapu-sapu.', localImage: '/src/assets/images/cat-354-wiki-ikan-air-tawar-sungai.svg', isWikiAtlas: true },
  { id: 529, name: 'Atlas Ikan: Ikan Karang Tropis & Indo-Pasifik', slug: 'atlas-ikan-karang-tropis-dunia', group: 'Fauna', description: 'Moorish idol, surgeonfish biru tang, triggerfish badut, mandarina warna-warni, ikan buntal, boxfish kuning, dan damselfish.', localImage: '/src/assets/images/cat-356-wiki-ikan-karang-raja-ampat.svg', isWikiAtlas: true },
  { id: 530, name: 'Atlas Ikan: Ikan Kerapu, Kakap, Barakuda & Ikan Dasar', slug: 'atlas-ikan-kerapu-kakap-dasar', group: 'Fauna', description: 'Kerapu goliath, kakap merah bakau, barakuda besar, ikan sebelah (halibut/flounder) bermata di satu sisi, dan scorpionfish.', localImage: '/src/assets/images/cat-356-wiki-ikan-karang-raja-ampat.svg', isWikiAtlas: true },
  { id: 531, name: 'Atlas Ikan: Ikan Pelagis Cepat, Pedang, Tuna & Layaran', slug: 'atlas-ikan-pelagis-tuna-pedang', group: 'Fauna', description: 'Ikan layaran tercepat di laut, marlin biru, todak (swordfish), tuna sirip biru Atlantik, mahi-mahi, wahoo, dan ikan terbang.', localImage: '/src/assets/images/cat-357-wiki-ikan-pelagis-hiu-pari.svg', isWikiAtlas: true },
  { id: 532, name: 'Atlas Ikan: Hiu & Ikan Bertulang Rawan Dunia (Chondrichthyes)', slug: 'atlas-ikan-hiu-dunia', group: 'Fauna', description: 'Hiu putih besar, hiu martil, hiu macan, hiu banteng air tawar, hiu Greenland berumur ratusan tahun, hiu perawat, dan chimaera.', localImage: '/src/assets/images/cat-357-wiki-ikan-pelagis-hiu-pari.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 533, name: 'Atlas Ikan: Pari, Pari Gergaji & Ikan Laut Dalam Purba', slug: 'atlas-ikan-pari-laut-dalam', group: 'Fauna', description: 'Coelacanth purba (Latimeria), pari elang bintik, ikan pari listrik torpedo, oarfish raksasa, anglerfish bercahaya, dan viperfish.', localImage: '/src/assets/images/cat-357-wiki-ikan-pelagis-hiu-pari.svg', isWikiAtlas: true },
  { id: 534, name: 'Atlas Biota Laut: Kepiting, Lobster, Udang & Teritip', slug: 'atlas-biota-krustasea-dunia', group: 'Fauna', description: 'Kepiting laba-laba raksasa Jepang, kepiting merah Pulau Natal, lobster Eropa, udang mantis pemukul super cepat, dan krill Antarktika.', localImage: '/src/assets/images/cat-358-wiki-krustasea-kepiting-udang.svg', isWikiAtlas: true },
  { id: 535, name: 'Atlas Biota Laut: Gurita, Cumi Raksasa, Nautilus & Siput', slug: 'atlas-biota-moluska-sefalopoda', group: 'Fauna', description: 'Nautilus berbilik cangkang, cumi-cumi raksasa Architeuthis, gurita penyamar Nusantara, siput kerucut geografis berbisa, dan nudibranch.', localImage: '/src/assets/images/cat-359-wiki-moluska-siput-kerang.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 536, name: 'Atlas Biota Laut: Kerang, Tiram, Karang, Ubur-Ubur & Bintang Laut', slug: 'atlas-biota-karang-ekinodermata', group: 'Fauna', description: 'Terumbu karang otak, anemon laut, ubur-ubur kotak Australia mematikan, ubur-ubur abadi Turritopsis, bintang laut mahkota berduri, dan teripang.', localImage: '/src/assets/images/cat-359-wiki-moluska-siput-kerang.svg', requiresSafetyNotice: true, isWikiAtlas: true },

  // ============================================================================
  // 537–552: Atlas Serangga, Laba-Laba & Invertebrata Dunia (Entomologi)
  // ============================================================================
  { id: 537, name: 'Atlas Serangga: Kupu-Kupu Sayap Burung, Ekor Walet & Raja', slug: 'atlas-serangga-kupu-kupu-dunia', group: 'Fauna', description: 'Kupu-kupu Alexandra terbesar dunia, kupu-kupu biru Morpho Amazon, monarch bermigrasi lintas benua, dan sayap burung Papua.', localImage: '/src/assets/images/cat-360-wiki-kupu-kupu-ngengat.svg', isWikiAtlas: true },
  { id: 538, name: 'Atlas Serangga: Ngengat Raksasa, Ulat Sutera & Ngengat Elang', slug: 'atlas-serangga-ngengat-dunia', group: 'Fauna', description: 'Ngengat luna, ngengat komet Madagaskar, ngengat tengkorak, ngengat kolibri, ulat sutera domestik Bombyx mori, dan ulat sutera emas.', localImage: '/src/assets/images/cat-360-wiki-kupu-kupu-ngengat.svg', isWikiAtlas: true },
  { id: 539, name: 'Atlas Serangga: Kumbang Tanduk, Kumbang Rusa & Kumbang Tinja', slug: 'atlas-serangga-kumbang-besar-dunia', group: 'Fauna', description: 'Kumbang hercules Amerika Tengah, kumbang Goliath Afrika, kumbang rusa Eropa, kumbang scarab suci, dan kumbang tanduk kelapa.', localImage: '/src/assets/images/cat-362-wiki-kumbang-capung-belalang.svg', isWikiAtlas: true },
  { id: 540, name: 'Atlas Serangga: Kumbang Permata, Kumbang Koksi & Kunang-Kunang', slug: 'atlas-serangga-kumbang-kecil-kunang', group: 'Fauna', description: 'Kumbang koksi tujuh bintik pengendali kutu daun, kumbang pembom bertahan dengan semprotan kimia panas, kumbang sungut panjang, dan kunang-kunang.', localImage: '/src/assets/images/cat-362-wiki-kumbang-capung-belalang.svg', isWikiAtlas: true },
  { id: 541, name: 'Atlas Serangga: Capung, Belalang, Jangkrik & Belalang Sembah', slug: 'atlas-serangga-capung-belalang-mantis', group: 'Fauna', description: 'Capung kaisar, belalang sembah anggrek penyamar, belalang gurun pembentuk kawanan, jangkrik mol penggali tanah, dan serangga daun.', localImage: '/src/assets/images/cat-362-wiki-kumbang-capung-belalang.svg', isWikiAtlas: true },
  { id: 542, name: 'Atlas Serangga: Lebah Madu, Lebah Kayu & Tawon Penyerbuk', slug: 'atlas-serangga-lebah-tawon-dunia', group: 'Fauna', description: 'Lebah madu Barat (Apis mellifera), lebah bumblebee Arktik, lebah kayu besar, tawon raksasa Asia, tawon kertas, dan tawon parasitoid.', localImage: '/src/assets/images/cat-361-wiki-lebah-madu-kelulut.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 543, name: 'Atlas Serangga: Semut, Rayap & Serangga Eusosial Dunia', slug: 'atlas-serangga-semut-rayap-dunia', group: 'Fauna', description: 'Semut pemotong daun penanam jamur, semut tentara Afrika, semut madu perut buncit, semut peluru Amazon, dan rayap pembangun gundukan raksasa.', localImage: '/src/assets/images/cat-363-wiki-semut-rayap-sosial.svg', isWikiAtlas: true },
  { id: 544, name: 'Atlas Serangga: Tonggeret, Kepik, Lalat & Nyamuk Dunia', slug: 'atlas-serangga-tonggeret-kepik-diptera', group: 'Fauna', description: 'Tonggeret periodik 17 tahun, serangga air berjalan (water strider), lalat bunga penyerbuk, lalat tsetse, dan siklus hidup serangga akuatik.', localImage: '/src/assets/images/cat-362-wiki-kumbang-capung-belalang.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 545, name: 'Atlas Arthropoda: Laba-Laba, Tarantula & Kalajengking Dunia', slug: 'atlas-arthropoda-laba-kalajengking-dunia', group: 'Fauna', description: 'Tarantula Goliath pemakan burung, laba-laba sutera emas, laba-laba pelompat pintar Portia, black widow, kalajengking kaisar, dan kelabang raksasa.', localImage: '/src/assets/images/cat-364-wiki-laba-kalajengking-arthropoda.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 546, name: 'Atlas Invertebrata: Cacing, Lintah, Kaki Seribu & Tardigrada', slug: 'atlas-invertebrata-cacing-tardigrada', group: 'Fauna', description: 'Tardigrada beruang air penahan radiasi ruang angkasa, kaki seribu raksasa Afrika, cacing beludru purba (velvet worm), dan cacing laut tabung hidrotermal.', localImage: '/src/assets/images/cat-365-wiki-cacing-tanah-invertebrata.svg', isWikiAtlas: true },

  // ============================================================================
  // 547–585: Atlas Flora, Botani, Jamur, Pertanian & Ras Ternak Dunia
  // ============================================================================
  { id: 547, name: 'Atlas Flora: Pohon Hutan Hujan Tropis Dunia', slug: 'atlas-flora-pohon-tropis-dunia', group: 'Flora', description: 'Pohon ikonik tropika global: mahoni Amerika, baobab raksasa Madagaskar-Afrika, kapok ceiba, brazil nut, karet Para, balsa, dan merbau.', localImage: '/src/assets/images/cat-310-wiki-pohon-kayu-hutan-hujan.svg', isWikiAtlas: true },
  { id: 548, name: 'Atlas Flora: Pohon Gugur Iklim Sedang (Ek, Maple, Birch)', slug: 'atlas-flora-pohon-iklim-sedang', group: 'Flora', description: 'Pohon ek Inggris, maple gula penghasil sirup, birch perak, beech Eropa, aspen bergetar, ginkgo biloba fosil hidup, dan sakura Jepang.', localImage: '/src/assets/images/cat-310-wiki-pohon-kayu-hutan-hujan.svg', isWikiAtlas: true },
  { id: 549, name: 'Atlas Flora: Konifer, Pinus, Cemara & Sequoia Raksasa', slug: 'atlas-flora-konifer-pinus-dunia', group: 'Flora', description: 'Gymnospermae berdaun jarum: redwood pesisir tertinggi di Bumi, sequoia raksasa, pinus Bristlecone tertua, cemara Norwegia, dan cedar Lebanon.', localImage: '/src/assets/images/cat-310-wiki-pohon-kayu-hutan-hujan.svg', isWikiAtlas: true },
  { id: 550, name: 'Atlas Flora: Palem, Kurma, Sawit & Bambu Dunia', slug: 'atlas-flora-palem-bambu-dunia', group: 'Flora', description: 'Kurma padang pasir, coco de mer berbiji terbesar di dunia, acai berry Amazon, palem wax Andes tertinggi, dan bambu raksasa Asia.', localImage: '/src/assets/images/cat-311-wiki-bambu-rotan-palma.svg', isWikiAtlas: true },
  { id: 551, name: 'Atlas Flora: Serealia, Biji Pangan & Pseudoserealia Dunia', slug: 'atlas-flora-serealia-pangan-dunia', group: 'Flora', description: 'Gandum roti, gandum durum, barley, oat, gandum hitam (rye), quinoa Andes, millet mutiara, teff Ethiopia, dan soba (buckwheat).', localImage: '/src/assets/images/cat-301-wiki-padi-serealia-biji-pangan.svg', isWikiAtlas: true },
  { id: 552, name: 'Atlas Flora: Umbi, Kacang & Biji Minyak Dunia', slug: 'atlas-flora-umbi-kacang-dunia', group: 'Flora', description: 'Kentang Andes, ubi yam Afrika, kacang tanah, lentil, chickpea (kacang arab), kacang almond, kenari, pistachio, wijen, dan kanola.', localImage: '/src/assets/images/cat-302-wiki-umbi-umbian-pati-nusantara.svg', isWikiAtlas: true },
  { id: 553, name: 'Atlas Flora: Buah-Buahan Tropis & Subtropis Dunia', slug: 'atlas-flora-buah-tropis-dunia', group: 'Flora', description: 'Alpukat Meksiko, jambu biji, markisa, sirsak, buah naga, delima, ara (tin), leci, kelengkeng, pepaya, dan kiwi.', localImage: '/src/assets/images/cat-305-wiki-buah-tropis-unggulan.svg', isWikiAtlas: true },
  { id: 554, name: 'Atlas Flora: Buah Iklim Sedang, Sitrus & Beri Dunia', slug: 'atlas-flora-buah-sitrus-beri-dunia', group: 'Flora', description: 'Apel domestik, pir, persik, ceri, prem, anggur Eropa, jeruk manis, lemon, zaitun Mediterania, stroberi, dan bluberi.', localImage: '/src/assets/images/cat-305-wiki-buah-tropis-unggulan.svg', isWikiAtlas: true },
  { id: 555, name: 'Atlas Flora: Sayuran Keluarga Kubis, Terong, Labu & Bawang', slug: 'atlas-flora-sayuran-dunia', group: 'Flora', description: 'Tomat, kubis, brokoli, wortel, bayam, selada, timun, labu parang, bawang bombai, bawang putih, paprika, dan asparagus.', localImage: '/src/assets/images/cat-307-wiki-sayuran-daun-pekarangan.svg', isWikiAtlas: true },
  { id: 556, name: 'Atlas Flora: Rempah, Herba Aromatik & Tanaman Bumbu Dunia', slug: 'atlas-flora-rempah-herba-dunia', group: 'Flora', description: 'Safron termahal di dunia, vanili Meksiko, kapulaga hijau, ketumbar, jintan, adas, rosemary, thyme, oregano, basil, dan peppermint.', localImage: '/src/assets/images/cat-308-wiki-rempah-rimpang-bumbu.svg', isWikiAtlas: true },
  { id: 557, name: 'Atlas Flora: Tanaman Obat Dunia & Sumber Farmasi Nabati', slug: 'atlas-flora-tanaman-obat-dunia', group: 'Flora', description: 'Pohon kina sumber kuinin antimalaria, artemisia antimalaria modern, tapak dara sumber vinkristin, willow sumber aspirin, ginkgo, dan ginseng.', localImage: '/src/assets/images/cat-309-wiki-tanaman-obat-fitofarmaka.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 558, name: 'Atlas Flora: Tanaman Industri, Serat, Pewarna & Minuman Dunia', slug: 'atlas-flora-industri-serat-dunia', group: 'Flora', description: 'Kapas, rami flax linen, hemp industri, sisal, bit gula, bunga matahari, yerba mate Amerika Selatan, chamomile, dan lavender.', localImage: '/src/assets/images/cat-320-wiki-serat-getah-atsiri.svg', isWikiAtlas: true },
  { id: 559, name: 'Atlas Flora: Anggrek Dunia & Flora Epifit Eksotis', slug: 'atlas-flora-anggrek-dunia', group: 'Flora', description: 'Anggrek bulan putih, anggrek kasut Venus, Cattleya Kolombia, Vanda biru, anggrek hantu tak berdaun, dan bromelia penampung air kanopi.', localImage: '/src/assets/images/cat-304-wiki-anggrek-alam-epifit-tropis.svg', isWikiAtlas: true },
  { id: 560, name: 'Atlas Flora: Kaktus, Sukulen & Tumbuhan Gurun Dunia', slug: 'atlas-flora-kaktus-sukulen-dunia', group: 'Flora', description: 'Kaktus saguaro raksasa Sonora, lidah buaya (Aloe vera), agave biru, pohon Yosua Mojave, welwitschia Namib berumur ribuan tahun, dan batu hidup Lithops.', localImage: '/src/assets/images/cat-319-wiki-sukulen-savana-ntt.svg', isWikiAtlas: true },
  { id: 561, name: 'Atlas Flora: Tumbuhan Karnivora & Tumbuhan Parasit Unik Dunia', slug: 'atlas-flora-karnivora-parasit-dunia', group: 'Flora', description: 'Perangkap lalat Venus (Dionaea), kantong semar pitcher Amerika Utara (Sarracenia), sundew lengket, Hydnora, dan bunga raksasa Rafflesia-Titan Arum.', localImage: '/src/assets/images/cat-331-wiki-flora-karnivora-kantong-semar.svg', isWikiAtlas: true },
  { id: 562, name: 'Atlas Flora: Tumbuhan Beracun Berbahaya & Alergen Dunia', slug: 'atlas-flora-tumbuhan-beracun-dunia', group: 'Flora', description: 'Identifikasi keselamatan: pohon manchineel paling beracun, belladonna, hemlock beracun, oleander, jarak risin, aconitum, dan poison ivy.', localImage: '/src/assets/images/cat-322-wiki-tumbuhan-beracun-berduri.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 563, name: 'Atlas Flora: Paku-Pakuan, Lumut, Likenes & Alga Dunia', slug: 'atlas-flora-paku-lumut-alga-dunia', group: 'Flora', description: 'Pakis air Azolla pengikat nitrogen, pakis pohon Cyathea purba, lumut gambut Sphagnum, lumut kerak rusa Arktik, kelp raksasa laut, dan spirulina.', localImage: '/src/assets/images/cat-315-wiki-paku-pakuan-lumut-tropis.svg', isWikiAtlas: true },
  { id: 564, name: 'Atlas Flora: Bunga Taman, Semak Hias & Tanaman Peneduh Dunia', slug: 'atlas-flora-bunga-hias-dunia', group: 'Flora', description: 'Mawar, tulip, bunga matahari, teratai biru Mesir, krisan, hydrangea, wisteria merambat, dan bunga bangkai Amorphophallus.', localImage: '/src/assets/images/cat-303-wiki-bunga-hias-flora-taman.svg', isWikiAtlas: true },
  { id: 565, name: 'Atlas Fungi: Jamur Pangan, Truffle & Makrofungi Dunia', slug: 'atlas-fungi-jamur-pangan-dunia', group: 'Flora', description: 'Jamur kancing (Agaricus bisporus), shiitake, enoki, maitake, chanterelle, porcini, morel, dan truffle hitam Prancis bernilai kuliner tinggi.', localImage: '/src/assets/images/cat-316-wiki-jamur-makro-cendawan.svg', isWikiAtlas: true },
  { id: 566, name: 'Atlas Fungi: Jamur Beracun Mematikan, Mikoriza & Kapang Bermanfaat', slug: 'atlas-fungi-jamur-beracun-mikoriza', group: 'Flora', description: 'Death cap (Amanita phalloides), destroying angel, fly agaric, jamur lingzhi obat, ergot penghasil alkaloid, ragi roti Saccharomyces, dan Penicillium.', localImage: '/src/assets/images/cat-316-wiki-jamur-makro-cendawan.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 567, name: 'Atlas Fauna Domestik: Ras Ternak, Kuda & Unggas Unggul Dunia', slug: 'atlas-fauna-ras-ternak-dunia', group: 'Fauna', description: 'Sapi Holstein Friesian, Wagyu, Angus, kuda Arab, domba Merino penghasil wol, kambing Saanen, lebah karniolan, dan merpati pos.', localImage: '/src/assets/images/cat-369-wiki-satwa-ternak-domestik.svg', isWikiAtlas: true },

  // ============================================================================
  // 568–635: Ekspansi Mendalam Sains, Ekosistem, Sejarah Regional, Teknologi & Nusantara
  // ============================================================================
  { id: 568, name: 'Bioma & Ekosistem Bumi Utama (Hutan Hujan hingga Tundra)', slug: 'bioma-ekosistem-bumi-utama', group: 'Navigasi & Alam', description: 'Karakteristik iklim, tanah, flora-fauna khas pada hutan hujan Amazon-Papua, taiga boreal, savana Afrika, stepa Eurasia, terumbu karang, dan tundra.', localImage: '/src/assets/images/cat-108-ekologi-terapan-dan-restorasi-lahan.svg' },
  { id: 569, name: 'Pencemaran, Konservasi & Krisis Keanekaragaman Hayati', slug: 'konservasi-ekologi-krisis-hayati', group: 'Navigasi & Alam', description: 'Kategori Daftar Merah IUCN, koridor satwa, restorasi gambut dan mangrove, mikroplastik laut, hujan asam, dan konvensi keanekaragaman hayati.', localImage: '/src/assets/images/cat-108-ekologi-terapan-dan-restorasi-lahan.svg' },
  { id: 570, name: 'Penjelajah Dunia & Ekspedisi Ilmiah Bersejarah', slug: 'penjelajah-dunia-ekspedisi-ilmiah', group: 'Masyarakat & Ekonomi', description: 'Marco Polo, Ibnu Battuta, Zheng He, Ferdinand Magellan, James Cook, Alfred Russel Wallace, Alexander von Humboldt, dan Roald Amundsen.', localImage: '/src/assets/images/cat-103-navigasi-bintang-belahan-bumi-selatan.svg' },
  { id: 571, name: 'Penemuan & Teknologi yang Mengubah Sejarah Manusia', slug: 'penemuan-teknologi-mengubah-sejarah', group: 'Energi & Teknik', description: 'Roda, kompas magnetik, mesin cetak Gutenberg, teleskop, mesin uap, telegraf, vaksin, lampu pijar, transistor, penisilin, dan internet.', localImage: '/src/assets/images/cat-25-teknik-dan-mekanika.svg' },
  { id: 572, name: 'Sejarah Ilmu Pengetahuan & Revolusi Ilmiah Dunia', slug: 'sejarah-ilmu-pengetahuan-dunia', group: 'Sains & Literasi', description: 'Perkembangan metode ilmiah empiris, observatorium Baitul Hikmah, Royal Society London, revolusi kimia Lavoisier, hingga proyek genom manusia.', localImage: '/src/assets/images/cat-38-pendidikan-dan-literasi.svg' },
  { id: 573, name: 'Kerajaan & Kekaisaran Besar Sejarah Dunia', slug: 'kerajaan-kekaisaran-sejarah-dunia', group: 'Sains & Literasi', description: 'Dinasti Han & Tang Tiongkok, Kekaisaran Maurya-Gupta India, Kekhalifahan Abbasiyah, Kekaisaran Ottoman, Kekaisaran Mali, Bizantium, Persia, dan Inka.', localImage: '/src/assets/images/cat-109-pengarsipan-dan-pelestarian-dokumen.svg' },
  { id: 574, name: 'Sejarah Asia Tenggara & Hubungan Maritim Nusantara', slug: 'sejarah-asia-tenggara-maritim', group: 'Sains & Literasi', description: 'Kerajaan Champa, Angkor Khmer, Ayutthaya, Kesultanan Melaka, Kesultanan Brunei, jalur pelayaran rempah Maluku, hingga pembentukan ASEAN.', localImage: '/src/assets/images/cat-49-indonesia-dan-pengetahuan-lokal.svg' },
  { id: 575, name: 'Sejarah Era Kemerdekaan hingga Reformasi Indonesia', slug: 'sejarah-kemerdekaan-reformasi-indonesia', group: 'Sains & Literasi', description: 'Peristiwa Rengasdengklok, Pertempuran Surabaya, Perundingan Linggarjati-KMB, Dekrit 1959, Trikora, Reformasi 1998, dan otonomi daerah.', localImage: '/src/assets/images/cat-49-indonesia-dan-pengetahuan-lokal.svg' },
  { id: 576, name: 'Alat Transportasi Udara, Ruang Angkasa & Dirgantara Modern', slug: 'teknologi-dirgantara-penerbangan-modern', group: 'Energi & Teknik', description: 'Pesawat jet komersial, helikopter, pesawat amfibi, roket pendorong ruang angkasa, satelit navigasi GPS-GNSS, dan dirgantara Indonesia N-250/N-219.', localImage: '/src/assets/images/cat-26-transportasi.svg' },
  { id: 577, name: 'Pelayaran, Kapal Laut & Teknologi Maritim Nusantara', slug: 'teknologi-maritim-kapal-nusantara', group: 'Energi & Teknik', description: 'Kapal layar Pinisi Bugis-Makassar, Jung Jawa kuno, kapal kargo kontainer, kapal selam, navigasi radar AIS, dan mercusuar.', localImage: '/src/assets/images/cat-117-pembuatan-perahu-dan-transportasi-air.svg' },
  { id: 578, name: 'Energi Nuklir, Hidrogen & Teknologi Penyimpanan Daya', slug: 'energi-nuklir-hidrogen-penyimpanan-daya', group: 'Energi & Teknik', description: 'Fisi dan fusi nuklir, reaktor torium, hidrogen hijau, sel bahan bakar, pompa penyimpanan hidro, superkapasitor, dan mikrogrid pintar.', localImage: '/src/assets/images/cat-16-energi-alternatif.svg' },
  { id: 579, name: 'Material Teknik, Metalurgi, Keramik & Nanoteknologi', slug: 'material-teknik-metalurgi-nano', group: 'Energi & Teknik', description: 'Baja tahan karat, paduan titanium, beton geopolimer, serat karbon, grafena, kaca borosilikat, semikonduktor silikon karbida, dan biomaterial.', localImage: '/src/assets/images/cat-25-teknik-dan-mekanika.svg' },
  { id: 580, name: 'Optika, Fotografi, Laser & Teknologi Pencitraan Medis', slug: 'optika-laser-pencitraan-medis', group: 'Sains & Literasi', description: 'Mikroskop elektron, teleskop radio-optis, laser medis dan industri, sinar-X Rontgen, CT scan, MRI, dan USG ultrasonik.', localImage: '/src/assets/images/cat-37-ilmu-pengetahuan-alam.svg' },
  { id: 581, name: 'Elektronika Dasar, Mikrokontroler & Otomasi Industri', slug: 'elektronika-mikrokontroler-otomasi', group: 'Energi & Teknik', description: 'Resistor, kapasitor, dioda, transistor MOSFET, penguat operasional, mikrokontroler AVR/ARM, protokol UART/SPI/I2C, dan sensor MEMS.', localImage: '/src/assets/images/cat-17-listrik-dasar.svg' },
  { id: 582, name: 'Kecerdasan Buatan, Sains Data & Pengolahan Bahasa Alami', slug: 'kecerdasan-buatan-sains-data', group: 'Energi & Teknik', description: 'Regresi, pohon keputusan, jaringan konvolusional visi komputer, embedding vektor, retrieval-augmented generation, dan etika serta audit bias AI.', localImage: '/src/assets/images/cat-110-jaringan-komputer-lokal-dan-server-offline.svg' },
  { id: 583, name: 'Kesehatan Masyarakat, Epidemiologi & Penyakit Menular Global', slug: 'kesehatan-masyarakat-epidemiologi-global', group: 'Botani & Medis', description: 'Imunitas kelompok, sanitasi air WASH, demam tifoid, kolera, hepatitis A/B/C, campak, polio, leptospirosis, dan zoonosis.', localImage: '/src/assets/images/cat-13-kesehatan-dan-kebersihan.svg', requiresSafetyNotice: true },
  { id: 584, name: 'Kesehatan Ibu, Anak, Gizi Buruk & Penyakit Degeneratif', slug: 'kesehatan-ibu-anak-gizi-degeneratif', group: 'Botani & Medis', description: 'Pencegahan stunting, anemia defisiensi besi, kesehatan kehamilan, asma, stroke, penyakit ginjal kronis, osteoporosis, dan kesehatan lansia.', localImage: '/src/assets/images/cat-13-kesehatan-dan-kebersihan.svg', requiresSafetyNotice: true },
  { id: 585, name: 'Kearifan Lokal, Subak, Sasi & Hukum Adat Maritim Nusantara', slug: 'kearifan-lokal-sasi-adat-nusantara', group: 'Masyarakat & Ekonomi', description: 'Sasi laut Maluku-Papua, Awig-awig Lombok, Panglima Laot Aceh, Lubuk Larangan Sumatra, Leuit Baduy, dan Smong Simeulue.', localImage: '/src/assets/images/cat-49-indonesia-dan-pengetahuan-lokal.svg' },
  { id: 586, name: 'Warisan Budaya Takbenda & Seni Pertunjukan Dunia', slug: 'warisan-budaya-takbenda-dunia', group: 'Masyarakat & Ekonomi', description: 'Kesenian tradisi dunia: Noh-Kabuki Jepang, opera Peking, Flamenco Spanyol, kaligrafi Arab-Tiongkok, tenun ikat NTT, dan reog Ponorogo.', localImage: '/src/assets/images/cat-116-pembuatan-alat-musik-dan-budaya-komunitas.svg' },
  { id: 587, name: 'Keajaiban Arsitektur Kuno & Monumen Bersejarah Dunia', slug: 'arsitektur-kuno-monumen-dunia', group: 'Konstruksi & Perkakas', description: 'Taj Mahal, Colosseum Roma, Angkor Wat Kamboja, Tembok Besar Tiongkok, Alhambra Spanyol, Hagia Sophia, dan Moai Pulau Paskah.', localImage: '/src/assets/images/cat-81-pertukangan-kayu-tradisional.svg' },
  { id: 588, name: 'Perpustakaan, Museum & Arsip Pengetahuan Terbesar Dunia', slug: 'perpustakaan-museum-arsip-dunia', group: 'Sains & Literasi', description: 'Perpustakaan Aleksandria Kuno, British Library, Perpustakaan Kongres AS, Museum Louvre, Museum Nasional Indonesia, dan Arsip Tropenmuseum.', localImage: '/src/assets/images/cat-109-pengarsipan-dan-pelestarian-dokumen.svg' },
  { id: 589, name: 'Satuan Pengukuran SI, Metrologi & Standar Internasional', slug: 'satuan-pengukuran-si-metrologi', group: 'Sains & Literasi', description: 'Tujuh satuan dasar SI (meter, kilogram, sekon, ampere, kelvin, mol, candela), kalibrasi jam atom, kecepatan cahaya, dan skala pengukuran.', localImage: '/src/assets/images/cat-106-matematika-terapan-lapangan.svg' },
  { id: 590, name: 'Sistem Kalender, Zonasi Waktu & Penanggalan Nusantara-Dunia', slug: 'sistem-kalender-waktu-dunia', group: 'Navigasi & Alam', description: 'Kalender Gregorian, Hijriah Qamariyah, Kalender Saka Bali, Pranata Mangsa Jawa, waktu UTC-GMT, serta zona WIB-WITA-WIT Indonesia.', localImage: '/src/assets/images/cat-103-navigasi-bintang-belahan-bumi-selatan.svg' },
  { id: 591, name: 'Atlas Fauna Endemik Pulau-Pulau Kecil & Wallace-Sahul', slug: 'atlas-fauna-pulau-kecil-wallacea', group: 'Fauna', description: 'Spesies pulau terisolasi Nusantara-Oseania: tarsius Sangihe, kakatua Seram, biawak Maluku, babi kerdil Bawean, dan burung kacamata.', localImage: '/src/assets/images/cat-367-wiki-fauna-wallacea-sulawesi.svg', isWikiAtlas: true },
  { id: 592, name: 'Atlas Biota: Ikan Hias Tropis, Guppy, Koi & Ikan Akuarium Dunia', slug: 'atlas-ikan-hias-akuarium-dunia', group: 'Fauna', description: 'Neon tetra Amazon, betta alam Kalimantan, guppy Venezuela, ikan discus, ikan pelangi Papua Melanotaenia, rasbora harlequin, dan botia badut.', localImage: '/src/assets/images/cat-355-wiki-ikan-endemik-konsumsi.svg', isWikiAtlas: true },
  { id: 593, name: 'Atlas Biota: Ikan Ekonomis & Budidaya Pesisir-Payau Dunia', slug: 'atlas-ikan-budidaya-payau-pesisir', group: 'Fauna', description: 'Kakap putih (barramundi), kerapu cantang, bandeng tambak, sidat anguiila, belanak, terubuk Riau, ikan terbang Sulawesi, dan kembung.', localImage: '/src/assets/images/cat-354-wiki-ikan-air-tawar-sungai.svg', isWikiAtlas: true },
  { id: 594, name: 'Atlas Flora: Tumbuhan Pakan Ternak, Rumput & Padang Stepa Dunia', slug: 'atlas-flora-padang-rumput-stepa', group: 'Flora', description: 'Alfalfa penambat nitrogen, semanggi putih, rumput gajah, rumput Vetiver, pampas Amerika Selatan, dan rumput savana Serengeti.', localImage: '/src/assets/images/cat-323-wiki-rumput-penutup-tanah.svg', isWikiAtlas: true },
  { id: 595, name: 'Atlas Flora: Tanaman Air Tawar, Rawa Gambut & Bakau Dunia', slug: 'atlas-flora-rawa-bakau-dunia', group: 'Flora', description: 'Teratai raksasa Victoria amazonica, papirus Nil kuno, tanaman bakau merah-hitam Amerika, rumbia sagu rawa, dan eceng gondok.', localImage: '/src/assets/images/cat-312-wiki-flora-mangrove-pesisir.svg', isWikiAtlas: true },
  { id: 596, name: 'Atlas Flora: Buah Hutan, Kacang-Kacangan & Bijian Nusantara-Asia', slug: 'atlas-flora-buah-kacang-asia', group: 'Flora', description: 'Kemiri, melinjo, petai cina, jengkol, namnam, bisbul, gandaria, mundu, kecapi, bacang, kweni, cempedak, dan tarap Kalimantan.', localImage: '/src/assets/images/cat-306-wiki-buah-eksotis-hutan.svg', isWikiAtlas: true },
  { id: 597, name: 'Atlas Flora: Kayu Pertukangan, Gaharu & Resin Bernilai Tinggi', slug: 'atlas-flora-kayu-gaharu-resin', group: 'Flora', description: 'Gaharu Aquilaria penghasil resin aromatik, cendana putih NTT, kayu sonokeling, merbau Papua, ulin besi Kalimantan, dan kayu sungkai.', localImage: '/src/assets/images/cat-310-wiki-pohon-kayu-hutan-hujan.svg', isWikiAtlas: true },
  { id: 598, name: 'Atlas Serangga: Kumbang Air, Capung Hutan & Ngengat Tropis', slug: 'atlas-serangga-kumbang-air-ngengat-tropis', group: 'Fauna', description: 'Kumbang air penyelam, capung jarum sayap lebar, ngengat bulan tropis, serangga tongkat raksasa Kalimantan, dan kumbang kilau.', localImage: '/src/assets/images/cat-362-wiki-kumbang-capung-belalang.svg', isWikiAtlas: true },
  { id: 599, name: 'Atlas Mamalia: Karnivora Kecil Dunia (Garangan, Meerkat, Genet)', slug: 'atlas-mamalia-herpestidae-viverridae', group: 'Fauna', description: 'Meerkat Kalahari hidup berkoloni, garangan India pengendali ular, genet bintik Afrika, fossa predator puncak Madagaskar, dan binturong.', localImage: '/src/assets/images/cat-345-wiki-karnivora-kecil-musang.svg', isWikiAtlas: true },
  { id: 600, name: 'Atlas Burung: Burung Hutan Hujan Amerika Tengah & Amazon', slug: 'atlas-burung-neotropik-amazon', group: 'Fauna', description: 'Tanager warna-warni, manakin penari hutan Amazon, toucan keelbilled, antbird, motmot berekor raket, dan harpy hutan hujan.', localImage: '/src/assets/images/cat-339-wiki-burung-paruh-bengkok.svg', isWikiAtlas: true },
  { id: 601, name: 'Atlas Burung: Burung Savana & Hutan Afrika Sub-Sahara', slug: 'atlas-burung-afrotropik-savana', group: 'Fauna', description: 'Oxpecker pemakan kutu kerbau-badak, burung sekretaris pemburu ular, guinea fowl bermahkota, hornbill tanah selatan, dan weaver sosial.', localImage: '/src/assets/images/cat-340-wiki-burung-cenderawasih-rangkong.svg', isWikiAtlas: true },
  { id: 602, name: 'Atlas Paleontologi: Dinosaurus & Fauna Prasejarah Dunia', slug: 'atlas-paleontologi-fauna-prasejarah', group: 'Sains & Literasi', description: 'Tyrannosaurus rex, Triceratops, Brachiosaurus, Velociraptor, Archaeopteryx peralihan unggas, Mamut berbulu, dan Stegodon purba Nusantara.', localImage: '/src/assets/images/cat-36-biologi-dasar.svg' },
  { id: 603, name: 'Atlas Antropologi & Budaya Pangan Fermentasi Dunia', slug: 'atlas-fermentasi-pangan-dunia', group: 'Air & Pangan', description: 'Kimchi Korea, miso-natto Jepang, keju tradisional Eropa, kefir Kaukasus, sourdough, tempe-oncom-tape-dadih Nusantara, dan cuka apel.', localImage: '/src/assets/images/cat-119-fermentasi-nusantara-dan-probiotik.svg' },
  { id: 604, name: 'Bencana Alam Bersejarah & Pelajaran Mitigasi Global', slug: 'bencana-alam-bersejarah-mitigasi', group: 'Navigasi & Alam', description: 'Letusan Toba purba, Pompeii 79 M, Krakatau 1883, Tsunami Samudra Hindia 2004, Gempa-Tsunami Palu 2018, dan Tohoku 2011.', localImage: '/src/assets/images/cat-94-mitigasi-erupsi-gunung-api.svg' },
  { id: 605, name: 'Atlas Tanaman Hutan Kota, Penyerap Karbon & Agroforestri', slug: 'atlas-flora-agroforestri-karbon', group: 'Flora', description: 'Pohon trembesi peneduh, sengon cepat tumbuh, akasia mangium, kaliandra merah, gamal, sukun, dan pohon buah agroforestri.', localImage: '/src/assets/images/cat-330-wiki-peneduh-kota-penyerap-polutan.svg', isWikiAtlas: true },
  { id: 606, name: 'Atlas Serangga Penyerbuk Liar & Keseimbangan Ekosistem', slug: 'atlas-serangga-penyerbuk-ekosistem', group: 'Fauna', description: 'Lebah soliter penggali tanah, tawon ara (fig wasp) penyerbuk khusus beringin, ngengat penyerbuk malam, dan kumbang penyerbuk palem.', localImage: '/src/assets/images/cat-361-wiki-lebah-madu-kelulut.svg', isWikiAtlas: true },
  { id: 607, name: 'Pembangunan Desa Mandiri, Air Bersih & Sanitasi Berkelanjutan', slug: 'pembangunan-desa-sanitasi-berkelanjutan', group: 'Air & Pangan', description: 'Sistem Pamsimas, penyaring air komunal, jamban sehat tropis, pengelolaan sampah terpadu TPS3R, biopori resapan, dan embung desa.', localImage: '/src/assets/images/cat-01-air-bersih.svg' },
  { id: 608, name: 'Rekayasa Pertanian Pesisir, Lahan Gambut & Lahan Kering', slug: 'rekayasa-pertanian-lahan-khusus', group: 'Air & Pangan', description: 'Sistem surjan rawa pasang surut Kalimantan, tanaman toleran salinitas, paludikultur gambut basah tanpa bakar, dan terasering bangku Bali.', localImage: '/src/assets/images/cat-05-pertanian.svg' },
  { id: 609, name: 'Atlas Burung: Burung Migran Lintas Jalur Terbang Asia-Australasia', slug: 'atlas-burung-migran-asia-australasia', group: 'Fauna', description: 'Spesies burung pantai dan elang migran sepanjang East Asian-Australasian Flyway melintasi pantai timur Sumatra, Jawa, dan Papua.', localImage: '/src/assets/images/cat-336-wiki-burung-air-bangau-kuntul.svg', isWikiAtlas: true },
  { id: 610, name: 'Atlas Fauna: Reptil & Amfibi Endemik Indonesia Timur & Barat', slug: 'atlas-herpetofauna-endemik-indonesia', group: 'Fauna', description: 'Kadal layar Ambon, biawak biru MacRae Raja Ampat, ular sanca timor, katak bertanduk Sumatra, dan kura-kura leher ular Pulau Rote.', localImage: '/src/assets/images/cat-349-wiki-kadal-biawak-komodo.svg', isWikiAtlas: true },
  { id: 611, name: 'Atlas Flora: Tanaman Rempah, Pewangi & Bahan Jamu Tradisional', slug: 'atlas-flora-bahan-jamu-tradisional', group: 'Flora', description: 'Temulawak, kencur, lempuyang, temu ireng, bangle, adas pulowaras, cabe jawa, pasak bumi, dan brotowali.', localImage: '/src/assets/images/cat-309-wiki-tanaman-obat-fitofarmaka.svg', requiresSafetyNotice: true, isWikiAtlas: true },
  { id: 612, name: 'Ensiklopedia Bahan Makanan Pokok Alternatif Dunia & Nusantara', slug: 'makanan-pokok-alternatif-dunia', group: 'Air & Pangan', description: 'Sorgum, sagu Metroxylon, sukun, pisang olah (plantain), ganyong, suweg, hanjeli (jali-jali), singkong mukibat, dan talas beneng.', localImage: '/src/assets/images/cat-302-wiki-umbi-umbian-pati-nusantara.svg' },
  { id: 613, name: 'Sejarah Seni Ukir, Tenun Tradisional & Kerajinan Nusantara', slug: 'seni-ukir-tenun-kerajinan-nusantara', group: 'Konstruksi & Perkakas', description: 'Tenun ikat Sumba, songket Palembang-Minangkabau, ulos Batak, ukiran Jepara-Asmat-Toraja, keris pusaka, dan gerabah Kasongan.', localImage: '/src/assets/images/cat-81-pertukangan-kayu-tradisional.svg' },
  { id: 614, name: 'Astronomi Praktis, Rasi Bintang & Navigasi Langit Selatan', slug: 'astronomi-praktis-rasi-bintang-selatan', group: 'Navigasi & Alam', description: 'Identifikasi rasi Crux (Salib Selatan), Scorpius, Orion, Centaurus, bintang Canopus, fase bulan, serta orientasi arah tanpa GPS.', localImage: '/src/assets/images/cat-103-navigasi-bintang-belahan-bumi-selatan.svg' },
  { id: 615, name: 'Kamus Besar Istilah Geografi, Iklim & Oseanografi', slug: 'istilah-geografi-iklim-oseanografi', group: 'Navigasi & Alam', description: 'Definisi presisi estuari, delta, fjord, kaldera, atol, laguna, sabana, stepa, tundra, isoterm, garis lintang, dan garis bujur.', localImage: '/src/assets/images/cat-22-geografi-dan-cuaca.svg' },
  { id: 616, name: 'Kamus Istilah Biologi, Ekologi & Taksonomi Ilmiah', slug: 'istilah-biologi-ekologi-taksonomi', group: 'Flora', description: 'Definisi binomial nomenklatur, endemik, simbiosis mutualisme, parasitisme, fotosintesis, respirasi, metamorfosis, trofik, dan rantai makanan.', localImage: '/src/assets/images/cat-36-biologi-dasar.svg' },
  { id: 617, name: 'Kamus Istilah Fisika, Energi & Kelistrikan Terapan', slug: 'istilah-fisika-energi-kelistrikan', group: 'Sains & Literasi', description: 'Definisi volt, ampere, watt, ohm, joule, newton, pascal, hertz, entropi, momentum, torsi, induksi elektromagnetik, dan efisiensi termal.', localImage: '/src/assets/images/cat-37-ilmu-pengetahuan-alam.svg' },
  { id: 618, name: 'Kamus Istilah Kedokteran, Anatomi & Kesehatan Dasar', slug: 'istilah-kedokteran-anatomi-dasar', group: 'Botani & Medis', description: 'Definisi patogen, antigen, antibodi, inflamasi, homeostasis, metabolisme, tekanan darah sistolik-diastolik, BMI, sepsis, dan anafilaksis.', localImage: '/src/assets/images/cat-13-kesehatan-dan-kebersihan.svg' },
  { id: 619, name: 'Kamus Istilah Hukum, Ekonomi & Kewarganegaraan', slug: 'istilah-hukum-ekonomi-kewarganegaraan', group: 'Masyarakat & Ekonomi', description: 'Definisi konstitusi, ratifikasi, yurisdiksi, inflasi, deflasi, PDB, neraca perdagangan, koperasi, hak kekayaan intelektual, dan otonomi daerah.', localImage: '/src/assets/images/cat-41-ekonomi-mandiri.svg' },
  { id: 620, name: 'Kamus Istilah Teknologi Informasi, Jaringan & Keamanan Digital', slug: 'istilah-teknologi-informasi-keamanan', group: 'Energi & Teknik', description: 'Definisi bandwidth, latensi, enkripsi asimetris, hash, API, cache, DNS, firewall, virtualisasi, kontainer, dan komputasi tepi (edge).', localImage: '/src/assets/images/cat-110-jaringan-komputer-lokal-dan-server-offline.svg' },
  { id: 621, name: 'Ensiklopedia Istilah 001: Pengolahan Air, Pangan, Agronomi & Ekologi', slug: 'ensiklopedia-istilah-001', group: 'Air & Pangan', description: 'Penjelasan istilah teknis air, tanah, pertanian, dan ekologi yang digunakan di seluruh artikel: koagulasi, flokulasi, turbiditas, akuaponik, xilem, floem, humus, dan garis biogeografi.', localImage: '/src/assets/images/cat-01-air-bersih.svg' },
  { id: 622, name: 'Ensiklopedia Istilah 002: Pertolongan Pertama, Toksikologi & Medis', slug: 'ensiklopedia-istilah-002', group: 'Botani & Medis', description: 'Penjelasan istilah medis dan keselamatan darurat di seluruh artikel: triase, hipovolemia, neurotoksin, pneumotoraks, anafilaksis, bidai, debridemen, dan hipotermia.', localImage: '/src/assets/images/cat-13-kesehatan-dan-kebersihan.svg', requiresSafetyNotice: true },
  { id: 623, name: 'Ensiklopedia Istilah 003: Bencana, Navigasi, Energi & Teknik Material', slug: 'ensiklopedia-istilah-003', group: 'Navigasi & Alam', description: 'Penjelasan istilah kebencanaan, geologi, energi, konstruksi, dan navigasi lapangan: likuefaksi, awan panas, azimut, MPPT, amperemeter, kuda-kuda, dan pirolisis.', localImage: '/src/assets/images/cat-94-mitigasi-erupsi-gunung-api.svg' },
];

export const ENCYCLOPEDIA_EXTRA_CATEGORIES: CategoryMeta[] = RAW_EXTRA_CATS.map((item) => ({
  id: item.id,
  name: item.name,
  slug: item.slug,
  group: item.group,
  description: item.description,
  localImage: item.localImage || '/src/assets/images/cat-38-pendidikan-dan-literasi.svg',
  imageSource: `Pelat Ensiklopedia #${item.id} · Arsip Pengetahuan Offline OSI`,
  imageLicense: 'CC0 1.0 Public Domain',
  diagramType: item.diagramType || (item.isWikiAtlas ? 'ecology-cycle' : 'compass-nav'),
  requiresSafetyNotice: Boolean(item.requiresSafetyNotice),
  isWikiAtlas: Boolean(item.isWikiAtlas),
}));
