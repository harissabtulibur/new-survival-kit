import {
  ArticleCatalogItem,
  CategoryMeta,
  KnowledgeArticleType,
} from '../types/survival';
import { ArticleClassificationResult } from './classificationAudit';

export interface DeepDomainGuidance {
  toolsBase: string[];
  basicExplanationBuilder: (item: ArticleCatalogItem, cat: CategoryMeta) => string[];
  executionStepsBuilder: (
    item: ArticleCatalogItem,
    cat: CategoryMeta,
    isWhatIf: boolean
  ) => { stepNumber: number; heading: string; detail: string }[];
  altMethods: (item: ArticleCatalogItem) => string[];
  realExamples: (item: ArticleCatalogItem) => string[];
  mistakes: (item: ArticleCatalogItem) => string[];
  safetyWarnings: (item: ArticleCatalogItem) => string[];
  emergencyAction: string;
  indonesiaTips: (item: ArticleCatalogItem) => string[];
}

interface SubDomainProfile {
  domainName: string;
  mechanism: string;
  whyItWorks: string;
  scientificBasis: string;
  requiredConditions: string;
  failureCauses: string;
  methodLimits: string;
  prerequisites: string;
  idealVsRealGap: string;
  safetyKnowledge: string;
  verifiedParameters: string;
  tools: string[];
  altMethods: string[];
  realExamples: string[];
  mistakes: string[];
  safetyWarnings: string[];
  emergencyAction: string;
  indonesiaTips: string[];
}

function resolveSubDomainProfile(categoryId: number, group: string, titleLower: string): SubDomainProfile {
  // 1. Air Bersih, Pemurnian, Irigasi, Plambing (1, 2, 51, 88, 607)
  if ([1, 2, 51, 88, 607].includes(categoryId) || /\b(air bersih|filtrasi|penyaringan|bio-pasir|biosand|klorin|sodis|mata air|sumur|desalinasi)\b/.test(titleLower)) {
    return {
      domainName: 'Hidrologi Lapangan & Pemurnian Air',
      mechanism:
        'Prinsip utama pengelolaan air adalah memisahkan tiga golongan pencemar secara bertahap: partikel tersuspensi (lumpur/koloid), kontaminan biologis (bakteri, protozoa, virus), serta senyawa kimia terlarut.',
      whyItWorks:
        'Menghilangkan kekeruhan sebelum disinfeksi mencegah patogen bersembunyi di balik partikel lumpur atau bahan organik, sehingga panas perebusan, radiasi UV matahari, atau dosis oksidan mampu menjangkau seluruh mikroorganisme secara merata.',
      scientificBasis:
        'Secara fisika-kimia dan mikrobiologi, pengendapan memengaruhi partikel >10 mikron lewat gaya gravitasi, media pasir-arang menahan partikel halus sekaligus mengadsorpsi senyawa organik melalui luas permukaan berpori, sementara suhu mendidih (100°C pada 1 atm) mendenaturasi protein struktural bakteri E. coli, Vibrio cholerae, dan kista Giardia dalam hitungan menit.',
      requiredConditions:
        'Diperlukan wadah inert yang bersih (HDPE #2, PP #5, kaca, atau logam tahan karat), air baku bebas cemaran minyak/logam berat, sumber panas atau sinar matahari langsung, serta media saring yang telah dicuci hingga air bilasannya jernih.',
      failureCauses:
        'Kegagalan paling sering terjadi ketika air keruh langsung disinari metode SODIS atau diberi klorin dosis standar tanpa pengendapan awal, arang tidak dicuci bersih sehingga menyumbat pori, atau terjadi kontaminasi silang dari gayung dan tangan setelah air matang.',
      methodLimits:
        'Filtrasi pasir-arang dan perebusan TIDAK mampu memisahkan garam terlarut (air laut/payau), logam berat terlarut (merkuri, arsenik, timbal), pestisida berat, atau limbah industri; kasus tersebut memerlukan distilasi penuh atau penghentian sumber air.',
      prerequisites:
        'Sebelum memulai, periksa bau, warna, busa, dan lingkungan hulu sumber air (jarak dari septic tank minimal 10–15 meter sesuai standar sanitasi dasar, serta bebas bangkai hewan atau buangan pabrik).',
      idealVsRealGap:
        'Pada kondisi ideal laboratorium, air baku memiliki kekeruhan rendah (<5 NTU) dan suhu konstan. Di kondisi nyata lapangan musim hujan atau pascabencana, air berlumpur tebal memerlukan pra-pengendapan 6–12 jam atau koagulan alami (misalnya serbuk biji kelor) serta waktu perebusan lebih lama bila berada di pegunungan >2.000 mdpl (3 menit mendidih bergolak).',
      safetyKnowledge:
        'Jangan menyentuh wadah panas tanpa pelindung, hindari pembakaran di ruang tertutup tanpa ventilasi (risiko CO), dan jangan pernah mencampur pemutih klorin dengan cuka atau pembersih asam karena menghasilkan gas klorin beracun.',
      verifiedParameters:
        'Perebusan aman: mendidih bergolak (rolling boil) minimal 1 menit di dataran rendah atau 3 menit di ketinggian >2.000 mdpl; pasteurisasi terukur pada ≥65°C selama 6 menit; metode SODIS botol PET bening membutuhkan 6 jam terik atau 2 hari berawan.',
      tools: [
        'Wadah penampung pangan bersih (plastik HDPE #2 / PP #5 / kaca / panci logam tertutup) & label tanggal',
        'Kain katun rapat minimal 4 lapis untuk pra-penyaringan partikel kasar',
        'Media filtrasi bersih terayak: kerikil, pasir kuarsa/sungai dicuci jernih, dan arang aktif tempurung kelapa',
        'Sumber pemanas stabil atau botol PET bening kapasitas 1–2 liter untuk disinfeksi',
      ],
      altMethods: [
        'Gunakan serbuk biji kelor (Moringa oleifera) atau tawas dosis terukur untuk mengendapkan lumpur pekat sebelum penyaringan kain.',
        'Jika kayu bakar terbatas, gunakan metode SODIS sinar UV-A di atap terbuka atau pengumpul uap kondensasi surya untuk air payau.',
      ],
      realExamples: [
        'Posko pengungsian banjir dan kekeringan di desa-desa Jawa, Kalimantan, dan NTT mengombinasikan ember pengendap kain 4 lapis dengan perebusan komunal guna mencegah KLB diare akut.',
        'Rumah tangga pesisir memanfaatkan penyaring bio-pasir drum HDPE sebagai penyuplai air bersih cadangan ketika jaringan PDAM terputus.',
      ],
      mistakes: [
        'Menganggap air mata air atau sumur yang tampak bening sudah pasti bebas bakteri patogen tanpa didisinfeksi.',
        'Memakai arang briket pabrikan atau kayu bercat sebagai media saring yang justru melarutkan zat kimia beracun.',
        'Mencelupkan gayung atau jari ke dalam air matang yang sudah didinginkan.',
      ],
      safetyWarnings: [
        'Perebusan dan filter pasir-arang TIDAK menghilangkan logam berat (merkuri, arsenik, timbal) maupun racun kimia industri—jangan pakai air di hilir tambang atau pabrik.',
        'Untuk klorinasi darurat, gunakan hanya natrium hipoklorit murni tanpa pewangi atau deterjen tambahan.',
      ],
      emergencyAction:
        'Bila muncul diare cair berulang, muntah, atau tanda dehidrasi setelah minum air meragukan, berikan oralit terstandar (1 liter air matang + 6 sdt datar gula + 1/2 sdt garam) secara bertahap dan rujuk ke fasilitas medis.',
      indonesiaTips: [
        'Tempurung kelapa, ijuk pohon aren, pasir kuarsa, dan biji kelor mudah diperoleh di hampir seluruh provinsi Indonesia sebagai bahan filtrasi berbiaya nol.',
        'Pada puncak musim hujan, pasang pengalih hujan pertama (first-flush diverter) selama 10–15 menit agar kotoran daun dan debu atap terbuang sebelum masuk tandon.',
      ],
    };
  }

  // 2. Pangan Darurat, Memasak Off-Grid, Pengawetan, Fermentasi, Pertanian, Peternakan (3..9, 52..60, 118..119, 608)
  if (
    group === 'Air & Pangan' ||
    /\b(pangan|makanan|memasak|fermentasi|pengawetan|pertanian|permakultur|peternakan|perikanan|benih|irigasi|jamur pangan|sagu|kelapa|gizi|lebah)\b/.test(
      titleLower
    )
  ) {
    return {
      domainName: 'Ketahanan Pangan, Agronomi & Pengolahan Tropis',
      mechanism:
        'Seluruh metode produksi dan pengawetan pangan bekerja dengan mengendalikan kadar air (water activity), suhu, keasaman (pH), atau keseimbangan nutrisi tanah/pakan agar mikroba pembusuk terhambat dan organisme produktif tumbuh optimal.',
      whyItWorks:
        'Penurunan kadar air di bawah ambang pertumbuhan kapang, pemanasan di atas titik mati patogen (>75°C inti bahan), atau fermentasi asam laktat menciptakan kondisi lingkungan selektif yang mempertahankan nilai kalori-protein sekaligus memperpanjang masa simpan tanpa lemari pendingin.',
      scientificBasis:
        'Secara biokimia pangan dan ekologi pertanian, enzim oksidatif dan bakteri pembusuk memerlukan air bebas (Aw > 0,85) serta oksigen/suhu hangat (25–40°C). Pengeringan surya, penggaraman osmotik, pengasapan fenolik, atau fermentasi anaerob menghentikan proliferasi patogen sambil menstabilkan nutrisi makro.',
      requiredConditions:
        'Bahan baku harus masih segar tanpa tanda pembusukan lanjut, bebas cemaran pestisida baru atau jamur beracun (aflatoksin), ditangani memakai wadah bersih terpisah antara bahan mentah dan siap santap, serta memiliki drainase/ventilasi yang cukup.',
      failureCauses:
        'Kegagalan sering disebabkan oleh penutupan wadah saat produk masih hangat (memicu kondensasi uap air dan pertumbuhan kapang), kebersihan pisau/tangan yang buruk, suhu pemanasan tidak merata pada bagian dalam daging/umbi, atau genangan air di media tanam.',
      methodLimits:
        'Pengawetan tradisional tidak dapat membalikkan bahan yang sudah busuk atau menyelamatkan makanan kaleng yang menggembung (risiko toksin botulinum tahan panas). Budidaya darurat juga dibatasi oleh musim, ketersediaan air, dan kesuburan media.',
      prerequisites:
        'Siapkan ruang kerja bebas lalat dan hewan pengerat, bersihkan seluruh peralatan dengan air bersih bersabun, verifikasi identitas bahan pangan liar (hindari singkong pahit/gadung mentah sebelum detoksifikasi), dan siapkan label tanggal produksi.',
      idealVsRealGap:
        'Dalam panduan buku teks, penjemuran dan pemanasan berlangsung pada cuaca cerah stabil. Di kenyataan lapangan tropis dengan kelembapan 75–90% dan hujan mendadak, pengeringan harus memanfaatkan rak gantung berjaring tinggi, kotak pengering surya tertutup plastik UV, atau pemanggangan bara terkendali.',
      safetyKnowledge:
        'Waspadai glikosida sianogenik pada umbi beracun, racun botulinum pada kaleng rusak/fermentasi anaerob gagal, serta bahaya karbon monoksida bila memasak dengan arang/kayu di ruangan tertutup.',
      verifiedParameters:
        'Suhu pemasakan inti aman daging/unggas >75°C; pendinginan ke suhu ruang (<30°C) wajib tuntas sebelum pengemasan kedap udara; blansir uap 2–4 menit menonaktifkan enzim sebelum pengeringan sayuran.',
      tools: [
        'Pisau bersih & talenan terpisah untuk bahan mentah dan matang',
        'Wadah simpan kedap udara (stoples kaca/HDPE bersih) lengkap dengan label tanggal',
        'Sumber panas terkendali, rak penjemur berjaring anti-lalat, atau perkakas kebun dasar (sekop/cangkul)',
        'Air bersih layak konsumsi untuk pencucian dan sanitasi alat',
      ],
      altMethods: [
        'Gunakan kotak retensi panas (haybox) berlapis kain/sekam kering untuk menuntaskan pemasakan biji-bijian sambil menghemat 50–70% kayu bakar.',
        'Manfaatkan gerabah tanah liat ganda berisi pasir basah (zeer pot) sebagai pendingin evaporatif alami tanpa listrik.',
      ],
      realExamples: [
        'Masyarakat pedesaan Nusantara mempertahankan stok pangan berbulan-bulan selama paceklik lewat fermentasi tempe/tapai, ikan asin kering, dan pengasapan tradisional.',
        'Kebun pekarangan sempit sistem permakultur bertingkat mampu menyuplai sayuran cepat panen (kangkung, bayam, kelor) dalam 21–30 hari.',
      ],
      mistakes: [
        'Menutup rapat stoples bahan kering saat masih hangat sehingga muncul embun dan kapang dalam 2–3 hari.',
        'Mengolah umbi gadung atau singkong pahit tanpa perendaman dan pemasakan penghilang racun sianida.',
        'Memakai satu talenan yang sama untuk memotong daging mentah dan sayuran lalap.',
      ],
      safetyWarnings: [
        'Jangan pernah mencicipi makanan kaleng menggembung, bocor, atau berbau menyimpang karena risiko toksin botulinum yang mematikan.',
        'Selalu pastikan ventilasi silang terbuka penuh saat memasak dengan tungku kayu atau arang.',
      ],
      emergencyAction:
        'Jika timbul mual hebat, muntah terus-menerus, diare, atau pandangan kabur seusai makan, hentikan konsumsi, simpan sampel makanan, berikan oralit bertahap, dan bawa korban ke fasilitas medis.',
      indonesiaTips: [
        'Manfaatkan kunyit, lengkuas, daun salam, garam krosok, dan pembungkus alami daun pisang/jati yang melimpah untuk mendukung higienitas pangan tropis.',
        'Sesuaikan jadwal tanam dan pengeringan dengan pola monsun setempat serta siapkan drainase bedengan tinggi untuk menghadapi curah hujan lebat.',
      ],
    };
  }

  // 3. Medis, Pertolongan Pertama, Kebersihan, Kesehatan Mental, Toksikologi (12..15, 61..70, 198, 299)
  if (
    group === 'Botani & Medis' ||
    categoryId === 198 ||
    categoryId === 299 ||
    /\b(pertolongan pertama|medis|p3k|luka|patah tulang|gigitan|sengatan|keracunan|toksikologi|kebidanan|gigi|hipotermia|tersedak|henti jantung|pendarahan|syok)\b/.test(
      titleLower
    )
  ) {
    return {
      domainName: 'Kedokteran Lapangan & Pertolongan Pertama Berbasis Bukti',
      mechanism:
        'Pertolongan pertama bekerja dengan menstabilkan jalur vital kehidupan—keamanan lingkungan penolong, jalan napas terbuka, pernapasan efektif, sirkulasi darah, serta pencegahan infeksi sekunder dan hipotermia—sambil mencegah cedera tambahan akibat penanganan keliru.',
      whyItWorks:
        'Intervensi cepat pada 5–10 menit pertama (seperti tekanan langsung pada pembuluh darah pecah, pendinginan luka bakar dengan air bersih mengalir, atau imobilisasi anggota gerak tergigit ular berbisa) secara langsung memperlambat syok hipovolemik, penyebaran bisa melalui limfatik, dan kerusakan jaringan ireversibel.',
      scientificBasis:
        'Dari sisi fisiologi darurat, tubuh mempertahankan perfusi organ vital melalui vasokonstriksi; kehilangan darah >15–30% volume atau gangguan jalan napas selama >4 menit memicu hipoksia otak cepat. Protokol berbasis bukti (WHO, IFRC, Kemenkes RI) memprioritaskan stabilisasi ABC/DRABC sebelum tindakan sekunder.',
      requiredConditions:
        'Lokasi penolong harus aman dari bahaya aktif (listrik, reruntuhan, api, hewan berbisa); tersedia kain bersih/kasa steril, air bersih layak bilas, sarung tangan atau penghalang plastik bersih, dan akses pencatatan waktu/gejala.',
      failureCauses:
        'Tindakan gagal atau justru membahayakan nyawa ketika penolong panik, memindahkan korban dugaan cedera tulang belakang tanpa stabilisasi, mengoleskan zat non-steril (pasta gigi/kopi/oli) ke luka bakar, atau menyayat/mengisap luka gigitan ular berbisa.',
      methodLimits:
        'Pertolongan pertama lapangan bersifat stabilisasi sementara dan BUKAN pengganti tindakan bedah, transfusi darah, antibiotik sistemik, maupun pemberian serum antibisa/antirabies di rumah sakit.',
      prerequisites:
        'Selalu mulai dengan penilaian bahaya (Danger) sebelum mendekati korban, cuci tangan atau pakai sarung tangan bersih, periksa tingkat kesadaran (AVPU), dan catat waktu tepat kejadian atau awal gejala.',
      idealVsRealGap:
        'Dalam simulasi pelatihan, pasien kooperatif dan perlengkapan lengkap tersedia. Pada keadaan nyata di lapangan, korban bisa gelisah/kesakitan, pencahayaan minim, hujan/lumpur menyulitkan sterilitas, serta ambulans tertunda beberapa jam—menuntut penggunaan alat improvisasi steril dan pemantauan tanda vital tiap 15 menit.',
      safetyKnowledge:
        'Lindungi penolong dari paparan darah/cairan tubuh infeksius, amankan diri dari sumber bahaya sekunder, dan jangan memberi minum atau makan kepada korban dengan penurunan kesadaran atau dugaan cedera perut.',
      verifiedParameters:
        'Pendekatan DRABC (Danger, Response, Airway, Breathing, Circulation); bilas luka bakar/paparan kimia dengan air bersih mengalir 15–20 menit; cuci luka gigitan berisiko rabies dengan air mengalir + sabun 15 menit; imobilisasi tekanan langsung 10–15 menit pada perdarahan aktif.',
      tools: [
        'Sarung tangan bersih/lateks atau pelapis plastik bersih & sabun cuci tangan',
        'Kasa steril / kain katun rebus bersih, perban gulung elastis, mitella, dan bidai kayu/bambu lurus',
        'Air matang bersih atau NaCl 0,9% untuk irigasi luka dan oralit darurat',
        'Buku catatan kecil & alat tulis untuk mencatat jam kejadian, dosis awal, dan perubahan tanda vital',
      ],
      altMethods: [
        'Bila kasa pabrikan habis, rebus kain katun bersih 20 menit dalam air mendidih lalu jemur/peras bersih dengan sarung tangan sebelum dipakai membalut.',
        'Bidai darurat dapat dibuat dari bilah bambu rata, kardus tebal terlipat, atau majalah yang dibalut kain empuk.',
      ],
      realExamples: [
        'Relawan kesehatan desa siaga bencana memakai protokol DRABC dan tekanan langsung untuk menstabilkan korban gempa sambil menunggu tim evakuasi medis.',
        'Tim pendaki gunung menerapkan pembalut elastis imobilisasi tanpa tourniquet ketat saat menghadapi kasus gigitan ular di jalur hutan terpencil.',
      ],
      mistakes: [
        'Mengoleskan pasta gigi, mentega, kopi, atau kecap pada luka bakar yang justru menjebak panas dan menyebabkan infeksi.',
        'Menyayat luka gigitan ular, mengisap bisa dengan mulut, atau memasang ikatan tourniquet mati yang memicu nekrosis jaringan.',
        'Memindahkan atau memijat korban dugaan cedera leher/tulang belakang secara sembarangan.',
      ],
      safetyWarnings: [
        'PERINGATAN MEDIS: Sesak napas berat, nyeri dada, perdarahan masif tidak berhenti, penurunan kesadaran, gigitan ular berbisa, dan keracunan sistemik memerlukan rujukan segera ke IGD/puskesmas terdekat.',
        'Jangan pernah memberi minum orang yang pingsan, kejang, atau setengah sadar karena berisiko tersedak fatal.',
      ],
      emergencyAction:
        'Segera hubungi layanan darurat 112 / 118 / 119 atau bawa ke fasilitas kesehatan terdekat; selama menunggu, pastikan jalan napas terbuka, kontrol perdarahan dengan tekanan langsung, dan cegah hipotermia dengan selimut kering.',
      indonesiaTips: [
        'Iklim tropis lembap mempercepat infeksi bakteri pada luka lecet dan risiko leptospirosis pascabanjir; jaga luka tetap bersih, kering, dan tertutup.',
        'Simpan daftar puskesmas dan RS rujukan terdekat yang memiliki stok Serum Anti Bisa Ular (SABU) dan Vaksin Anti Rabies (VAR).',
      ],
    };
  }

  // 4. Energi, Listrik, Panel Surya, Elektronik, Radio Komunikasi, Server Offline, Mekanika (16..20, 25, 71..80, 110, 581)
  if (
    group === 'Energi & Teknik' ||
    categoryId === 25 ||
    /\b(listrik|panel surya|surya|baterai|aki|radio|antena|elektronik|turbin|mikrohidro|biogas|generator|diesel|pompa|las|pandai besi|mikrokontroler)\b/.test(
      titleLower
    )
  ) {
    return {
      domainName: 'Rekayasa Energi, Kelistrikan & Komunikasi Off-Grid',
      mechanism:
        'Sistem energi, radio, dan mekanika off-grid mengonversi energi alam (radiasi foton matahari, aliran air, biogas, energi kimia baterai) menjadi daya listrik/mekanis atau gelombang elektromagnetik terarah melalui rangkaian konduktor berproteksi arus.',
      whyItWorks:
        'Pengaturan tegangan, penampang konduktor sesuai kuat arus, dan pemasangan sekring pengaman menjaga agar energi mengalir ke beban atau antena dengan rugi daya minimal tanpa memicu panas berlebih maupun kerusakan komponen semikonduktor.',
      scientificBasis:
        'Hukum Ohm ($V = I \\times R$) dan hukum daya ($P = V \\times I$, rugi panas $P_{rugi} = I^2 R$) menentukan ukuran kabel dan proteksi rangkaian; sementara pada radio, penyesuaian impedansi antena (SWR mendekati 1:1) memastikan energi RF dipancarkan ke udara dan tidak memantul membakar penguat akhir.',
      requiredConditions:
        'Area kerja harus kering, berventilasi baik (khususnya pengisian aki/baterai dan generator), memakai konduktor tembaga berkualitas tanpa retak isolasi, serta dilengkapi sekring atau pemutus arus DC/AC sesuai kapasitas beban.',
      failureCauses:
        'Kerusakan paling umum adalah polaritas terbalik (+ / -), kabel terlalu tipis yang memanas pada arus DC tinggi, sambungan longgar/teroksidasi di terminal, melepas baterai saat panel surya masih terhubung ke SCC, atau menekan tombol PTT radio tanpa antena terpasang.',
      methodLimits:
        'Sistem surya atau mikrohidro skala kecil tidak dirancang untuk menanggung beban pemanas resistif berdaya besar (setrika, pemanas air, las listrik berat) tanpa kapasitas inverter dan bank baterai yang jauh lebih besar.',
      prerequisites:
        'Putuskan seluruh sumber daya listrik, lepas perhiasan logam di tangan, siapkan multimeter untuk verifikasi tegangan dan kontinuitas, serta hitung total watt-jam (Wh) beban sebelum merakit.',
      idealVsRealGap:
        'Di lembar spesifikasi pabrik, panel surya dan baterai diuji pada suhu 25°C kondisi bersih. Di iklim panas-lembap Indonesia, efisiensi panel turun saat suhu atap >45°C, awan tebal monsun menurunkan hasil harian hingga 40–70%, dan udara garam pesisir mempercepat korosi terminal.',
      safetyKnowledge:
        'Arus hubung singkat aki 12V menghasilkan percikan api ratusan ampere yang dapat melelehkan kunci pas dan memicu ledakan gas hidrogen baterai; listrik AC 220V berisiko fatal menyebabkan fibrilasi jantung.',
      verifiedParameters:
        'Target rugi tegangan kabel DC ≤3%; urutan koneksi Solar Charge Controller wajib Baterai dulu -> Panel Surya -> Beban (pelepasan dibalik); pasang sekring sedekat mungkin (<15–20 cm) dari kutub positif baterai.',
      tools: [
        'Multimeter digital/analog untuk cek tegangan (V), kontinuitas, dan polaritas',
        'Perkakas berisolasi karet: tang potong/kombinasi, obeng, kunci pas, dan pemotong kabel',
        'Komponen pengaman wajib: sekring/MCB DC sesuai ampere, skun kabel, selongsong heat shrink, dan isolasi listrik',
        'Alat pelindung diri: kacamata kerja, alas kaki karet kering, dan sarung tangan kerja',
      ],
      altMethods: [
        'Utamakan beban DC langsung (lampu LED 12V, radio HT, charger DC-DC) untuk menghindari rugi konversi inverter 10–20%.',
        'Dalam kondisi darurat suku cadang, manfaatkan komponen bekas kendaraan (aki, sekring otomotif, alternator/regulator) yang lolos uji multimeter.',
      ],
      realExamples: [
        'Posko komunikasi relawan memakai panel surya lipat dan aki kering plus antena J-Pole bambu/tembaga agar radio VHF 2 meter menjangkau desa terisolasi sejauh puluhan kilometer.',
        'Klinik lapangan di pulau terpencil menjalankan kulkas vaksin DC dan lampu medis sepanjang malam dengan bank baterai terproteksi sekring.',
      ],
      mistakes: [
        'Menyambung panel surya ke SCC sebelum baterai terpasang.',
        'Menekan tombol pancar (PTT) pada HT tanpa antena terpasang sehingga merusak transistor pemancar.',
        'Menggunakan kabel audio tipis atau sambungan puntir longgar tanpa isolasi untuk arus aki besar.',
      ],
      safetyWarnings: [
        'BAHAYA LISTRIK & BATERAI: Hubung singkat aki atau baterai litium-ion tertusuk berisiko ledakan/kebakaran termal cepat; AC 220V dapat mematikan seketika.',
        'Jangan menyiram kebakaran listrik atau baterai dengan air—gunakan pasir kering atau APAR CO2/bubuk kimia kering.',
      ],
      emergencyAction:
        'Jika terjadi sengatan listrik, JANGAN sentuh korban langsung; putus MCB/baterai atau singkirkan kabel dengan kayu/plastik kering, periksa napas/nadi, dan lakukan resusitasi bila terlatih.',
      indonesiaTips: [
        'Pasang sistem grounding dan pelindung lonjakan petir memadai karena Indonesia memiliki aktivitas badai petir tropis sangat tinggi.',
        'Lapisi sambungan terminal luar dengan gemuk silikon/dielektrik untuk mencegah korosi akibat kelembapan 80% dan udara laut.',
      ],
    };
  }

  // 5. Bencana, Keselamatan, Mitigasi Erupsi/Tsunami/Karhutla/SAR (27, 28, 94..97, 101..102, 115, 120)
  if (
    group === 'Bencana & Keselamatan' ||
    /\b(gempa|tsunami|erupsi|gunung api|banjir|longsor|kebakaran|karhutla|tas siaga|evakuasi|sar|radiasi|abu vulkanik|puting beliung|peringatan dini)\b/.test(
      titleLower
    )
  ) {
    return {
      domainName: 'Manajemen Krisis, Evakuasi & Mitigasi Bencana',
      mechanism:
        'Keselamatan bencana bertumpu pada pemutusan paparan terhadap energi merusak (reruntuhan gempa, gelombang tsunami, aliran lahar/awan panas, asap beracun, atau arus banjir) pada jendela waktu emas beberapa detik hingga menit pertama.',
      whyItWorks:
        'Mengenal tanda bahaya dini alami dan menerapkan refleks prosedur teruji (seperti Drop-Cover-Hold On saat gempa atau evakuasi vertikal/bukit mengikuti aturan 20-20-20 tsunami) menghindarkan manusia dari area berdampak paling mematikan sebelum infrastruktur runtuh atau sirine padam.',
      scientificBasis:
        'Secara geofisika dan keselamatan struktur, gelombang primer gempa tiba sebelum kerusakan terburuk, gelombang tsunami lokal dapat menghantam pesisir Indonesia dalam 15–30 menit pascagempa kuat, dan gaya dorong fluida air banjir setinggi 30 cm mengalir deras sudah melampaui gaya gesek pijakan kaki manusia dewasa.',
      requiredConditions:
        'Diperlukan kesadaran posisi titik aman terdekat (meja kokoh, lapangan terbuka bebas kabel/kaca, dataran tinggi >10–20 m mdpl untuk pesisir), jalur evakuasi tidak terkunci, serta Tas Siaga Bencana yang mudah diraih dalam <1 menit.',
      failureCauses:
        'Kegagalan fatal terjadi ketika warga menunggu kepastian sirine/media sosial di pesisir, berlari keluar gedung kaca saat guncangan kuat berlangsung, nekat menggunakan kendaraan bermotor hingga terjebak macet di zona tsunami, atau mencoba menyeberangi arus banjir.',
      methodLimits:
        'Prosedur perlindungan darurat tidak menjamin keselamatan apabila seseorang tetap bertahan di zona merah bahaya langsung (zona awan panas KRB III, bangunan struktur rapuh yang tidak dievakuasi, atau aliran banjir bandang).',
      prerequisites:
        'Petakan dua jalur keluar rumah/tempat kerja, tetapkan titik kumpul keluarga yang disepakati bersama sebelum krisis, dan simpan salinan dokumen penting dalam map kedap air.',
      idealVsRealGap:
        'Dalam brosur simulasi, listrik menyala, jalan lancar, dan jalur evakuasi terang benderang. Di bencana nyata malam hari, listrik padam total, debu runtuhan menghalangi napas, sinyal seluler putus, dan kepanikan massa terjadi—sehingga peluit, senter kepala, masker N95, dan sepatu kokoh di samping tempat tidur sangat menentukan.',
      safetyKnowledge:
        'Waspadai gempa susulan, kabel listrik putus di genangan air, kebocoran gas LPG di ruangan tertutup (dilarang menyalakan sakelar lampu atau korek api), dan gelombang tsunami susulan yang bisa bertahan berjam-jam.',
      verifiedParameters:
        'Aturan Emas 20-20-20 tsunami lokal: gempa >20 detik (atau guncangan kuat tak bisa berdiri) -> segera evakuasi dalam 20 menit ke tempat tinggi >20 meter; jangan seberangi banjir deras setinggi >15–30 cm; jarak minimal sinyal peluit darurat: 3 tiupan pendek berulang.',
      tools: [
        'Tas Siaga Bencana 72 jam: air minum, makanan siap santap, kotak P3K, senter kepala & baterai cadangan',
        'Peluit darurat bervolume nyaring & masker debu N95/kain basah darurat untuk abu/asap',
        'Sepatu tertutup bersol kuat, sarung tangan kerja tebal, jas hujan, dan pakaian ganti kering',
        'Peta rute evakuasi kertas lokal, radio baterai/engkol FM-AM, dan salinan dokumen keluarga kedap air',
      ],
      altMethods: [
        'Bila daerah pesisir benar-benar datar dan jauh dari bukit saat tsunami mengancam, lakukan evakuasi vertikal ke lantai 3 atau lebih gedung beton bertulang kokoh yang berdiri tegak.',
        'Jika terperangkap asap kebakaran atau abu vulkanik tanpa masker N95, basahi kain katun bersih berlapis untuk menyaring partikel besar sambil merangkak rendah dekat lantai bebas asap pekat.',
      ],
      realExamples: [
        'Kearifan lokal Smong masyarakat Pulau Simeulue Aceh membuat puluhan ribu warga langsung lari ke bukit segera setelah gempa kuat 2004, menghasilkan tingkat keselamatan luar biasa.',
        'Komunitas desa siaga bencana di lereng Merapi dan Kelud menggunakan jalur evakuasi bertanda jelas serta radio komunitas HT untuk mempercepat pengungsian warga rentan.',
      ],
      mistakes: [
        'Menunggu sirine atau pesan resmi HP sebelum menjauh dari pantai setelah gempa kuat terasa lama.',
        'Menyalakan pemantik api atau sakelar listrik saat mencium bau gas LPG bocor.',
        'Kembali masuk ke rumah atau turun ke lembah sungai sebelum otoritas/BNPB menyatakan kondisi benar-benar aman.',
      ],
      safetyWarnings: [
        'BAHAYA NYAWA LANGSUNG: Jangan pernah melintasi arus banjir deras maupun berdiri dekat retakan lereng pasca-hujan lebat atau di zona bahaya gunung api aktif.',
        'Saat gempa, hindari lift, jendela kaca besar, dan dinding luar rapuh; lindungi kepala dan leher hingga guncangan berhenti.',
      ],
      emergencyAction:
        'Prioritaskan penyelamatan nyawa di atas harta benda. Evakuasi ke titik aman terbuka/tinggi, beri pertolongan pertama cedera berat, tiup peluit 3x berkala bila terjebak, dan hubungi 112 / BNPB / Basarnas segera setelah akses tersedia.',
      indonesiaTips: [
        'Indonesia berada di pertemuan 3 lempeng tektonik utama dan jalur Cincin Api Pasifik—siapkan mitigasi serempak untuk gempa, tsunami, erupsi, dan banjir-longsor monsun.',
        'Simpan sepatu kokoh dan senter di samping tempat tidur agar kaki terlindungi dari pecahan kaca saat gempa malam hari.',
      ],
    };
  }

  // 6. Navigasi, Cuaca, Bertahan di Alam, Shelter, Konstruksi, Perkakas, Transportasi (21..26, 29..34, 45..47, 81..93, 98..105, 117)
  if (
    group === 'Navigasi & Alam' ||
    group === 'Konstruksi & Perkakas' ||
    /\b(navigasi|kompas|peta|bintang|cuaca|hutan|pegunungan|pesisir|perkotaan|rawa|gua|sungai|shelter|tenda|tempat tinggal|perkakas|tali|simpul|panjat|konstruksi|bambu|kayu|perahu)\b/.test(
      titleLower
    )
  ) {
    return {
      domainName: 'Navigasi Medan, Teknik Bertahan Alam & Konstruksi Darurat',
      mechanism:
        'Navigasi, pembuatan shelter, dan teknik lapangan bekerja dengan memanfaatkan acuan fisik tetap (medan bumi, posisi matahari/bintang, garis air) serta prinsip geometri struktur (segitiga pengaku, drainase atap miring, distribusi beban simpul tali).',
      whyItWorks:
        'Menggabungkan orientasi arah terukur (bearing/peta) dengan perlindungan termal berinsulasi udara kering menjaga kestabilan suhu inti tubuh manusia (37°C) dan mencegah kehilangan arah maupun energi yang memicu kelelahan fatal.',
      scientificBasis:
        'Kehilangan panas tubuh melalui konduksi ke tanah lembap dan konveksi angin berlangsung puluhan kali lebih cepat dalam kondisi basah; struktur miring A-frame/lean-to berinsulasi alas kering memutus jalur kehilangan panas tersebut, sementara triangulasi kompas menghilangkan kesalahan lingkaran jalan manusia di hutan lebat.',
      requiredConditions:
        'Pilih lokasi bebas bahaya atas kepala (deadfall/dahan rapuh), jauh dari alur sungai kering rawan banjir bandang, tanah berdrainase miring ringan, serta peralatan potong/ikat yang terawat tajam dan aman.',
      failureCauses:
        'Kecelakaan sering dipicu mendirikan tenda di dasar lembah/pinggir sungai gunung, tidak membuat parit drainase sekeliling shelter, berjalan tanpa batas waktu istirahat hingga malam gelap, atau memakai simpul mati yang macet saat basah menanggung beban berat.',
      methodLimits:
        'Shelter alam sementara dan navigasi dasar tidak menggantikan peralatan pendakian teknis di badai ekstrem/tebing vertikal atau evakuasi SAR terorganisir ketika terjadi cedera patah tulang atau hipotermia berat.',
      prerequisites:
        'Hentikan perjalanan dengan prinsip S.T.O.P. (Stop, Think, Observe, Plan) begitu ragu arah atau cuaca berubah drastis; tinggalkan catatan rencana rute kepada keluarga/pos jaga sebelum memasuki alam bebas.',
      idealVsRealGap:
        'Di hari cerah, kompas terbaca mudah dan kayu kering melimpah. Di hujan hutan tropis Indonesia, jarak pandang turun <15 meter, ranting luar basah kuyup (kayu kering tersembunyi di dalam batang mati berdiri atau rumpun bambu belah), dan suhu malam gunung 10–15°C basah angin cepat memicu hipotermia tropis.',
      safetyKnowledge:
        'Jaga jarak aman tebas parang/golok (minimal dua panjang lengan dari orang lain), pasang sarung bilah segera setelah selesai dipakai, dan perhatikan perubahan warna air sungai gunung yang tiba-tiba keruh/membawa ranting tanda banjir bandang hulu.',
      verifiedParameters:
        'Rule of Threes prioritas bertahan hidup: ~3 menit tanpa oksigen, ~3 jam tanpa perlindungan suhu di kondisi ekstrem, ~3 hari tanpa air, ~3 minggu tanpa makan; sudut atap shelter hujan minimal 40–45°; batas jalan aman berhenti membangun kamp 1–2 jam sebelum gelap (~16.30–17.00 WIB).',
      tools: [
        'Peta topografi kertas dalam plastik kedap air, kompas bidik, peluit darurat, dan senter kepala',
        'Perkakas tangan aman bersarung: pisau lapangan/parang, gergaji lipat, dan batu asah',
        'Tali paracord/ijuk/nilon serbaguna & terpal ringan tahan air',
        'Perlengkapan proteksi tubuh: jas hujan, pakaian lapis cepat kering (non-katun), dan alas tidur isolasi tanah',
      ],
      altMethods: [
        'Jika kompas hilang saat langit cerah, gunakan metode bayangan tongkat (shadow-tip) di siang hari atau rasi bintang Salib Selatan (Crux) di malam belahan bumi selatan.',
        'Material konstruksi darurat di Indonesia dapat memanfaatkan bambu petung/apus, ikatan kulit rotan/ijuk, dan atap daun rumbia/nipah/pisang bertumpuk seperti sisik.',
      ],
      realExamples: [
        'Tim pencinta alam dan relawan SAR di Gunung Semeru, Rinjani, dan hutan Kalimantan menggunakan kombinasi parit drainase, bivak terpal miring, dan navigasi kontur punggungan untuk bertahan aman saat badai.',
        'Tukang desa membangun hunian transisi bambu dengan sambungan pasak bambu dalam hitungan hari pascagempa.',
      ],
      mistakes: [
        'Memakai pakaian katun (kaos/jeans) saat mendaki gunung hujan yang menyerap air dan mempercepat hipotermia.',
        'Mendirikan tenda di dasar lembah sungai kering atau di bawah pohon tua lapuk.',
        'Melanjutkan berjalan memaksa saat kabut pekat malam hari tanpa jalur jelas.',
      ],
      safetyWarnings: [
        'WASPADA HIPOTERMIA & ARUS SUNGAI: Hipotermia fatal di Indonesia paling sering terjadi pada suhu 10–15°C saat baju basah terkena angin. Jangan nekat menyeberangi sungai berarus deras sendirian tanpa tali pengaman dan pengamatan kedalaman.',
        'Periksa bagian atas tajuk pohon dari dahan mati menggantung (widowmaker) sebelum mendirikan tempat berteduh.',
      ],
      emergencyAction:
        'Jika tersesat atau cuaca ekstrem, hentikan pergerakan segera, dirikan perlindungan kering sebelum gelap, ganti baju basah, hangatkan tubuh, hemat baterai alat komunikasi, dan kirim sinyal darurat 3 kali berkala.',
      indonesiaTips: [
        'Di Indonesia dekat garis khatulistiwa, matahari terbenam cepat sekitar pukul 17.30–18.30 sepanjang tahun dengan gelap hutan datang lebih dini di bawah kanopi lebat.',
        'Bambu lokal tersedia luas dan kuat ditarik serta ditekan; hindari memecahkan ruas bambu saat mengikat dengan selalu mengebor/membuat pasak atau mengikat dekat buku ruas (nodus).',
      ],
    };
  }

  // 7. Flora, Fauna, Fungi, Ekologi (terutama HOW_TO / WHAT_IF di kategori Flora/Fauna 121-300 & 10-11)
  if (group === 'Flora' || group === 'Fauna' || categoryId === 10 || categoryId === 11) {
    const isFauna = group === 'Fauna' || categoryId === 48;
    return {
      domainName: isFauna
        ? 'Etologi Satwa, Keselamatan Fauna & Pengelolaan Ekologis'
        : 'Botani Lapangan, Fitokimia Aman & Pengelolaan Flora',
      mechanism: isFauna
        ? 'Pengelolaan interaksi manusia-satwa dan teknik terkait fauna didasarkan pada pembacaan perilaku alami satwa, pengenalan tanda lapangan, pengendalian pemicu konflik/zoonosis, serta perlindungan medis terstandar.'
        : 'Identifikasi dan pengolahan flora bertumpu pada verifikasi struktur morfologi tumbuhan, pemisahan bagian yang mengandung senyawa bermanfaat versus toksin/oksalat/getah iritan, serta teknik regenerasi vegetatif maupun generatif yang menjaga populasi alam.',
      whyItWorks: isFauna
        ? 'Mengetahui zona nyaman, jam aktif, serta tanda peringatan defensif satwa mencegah serangan mendadak; sementara metode penghalauan pasif dan biosekuriti memutus ketertarikan satwa masuk ke hunian manusia.'
        : 'Kombinasi verifikasi minimal tiga ciri botani (daun, batang/getah, bunga/buah) mencegah kekeliruan fatal dengan spesies mirip yang beracun, sementara pengolahan tepat menonaktifkan senyawa antinutrisi atau iritan sebelum pemanfaatan.',
      scientificBasis: isFauna
        ? 'Secara biologis, serangan satwa liar hampir selalu dipicu mekanisme pertahanan teritorial, perlindungan anak, atau keterkejutan jarak dekat. Pada kasus bisa ular/sengatan, racun menyebar melalui sistem limfatik yang lajunya diperlambat oleh imobilisasi tenang tanpa kepanikan.'
        : 'Secara anatomi dan biokimia tumbuhan, senyawa sekunder (alkaloid, glikosida, tanin, saponin, kristal kalsium oksalat) terkonsentrasi berbeda pada akar, kulit, daun tua/muda, atau biji—sehingga teknik panen, perendaman, atau pemanasan menentukan keamanan hasil.',
      requiredConditions: isFauna
        ? 'Wajib menjaga jarak aman pengamatan, menghindari memojokkan satwa tanpa jalur kabur, memakai alas kaki tertutup tinggi di semak/perairan, serta mengetahui kontak faskes terdekat.'
        : 'Pastikan spesimen berasal dari lokasi bersih bebas semprotan pestisida/limbah, amati lebih dari satu bagian organ tumbuhan, dan siapkan sarung tangan pelindung sebelum menyentuh getah atau bulu daun asing.',
      failureCauses: isFauna
        ? 'Kegagalan fatal muncul akibat meremehkan satwa kecil yang tampak jinak, menyorot atau mengejar satwa hingga panik menyerang, serta tindakan keliru seperti menyayat atau mengisap luka gigitan ular.'
        : 'Kesalahan identifikasi terjadi bila hanya mengandalkan satu ciri (seperti bentuk daun saja atau nama daerah lokal yang berbeda antar pulau), atau langsung mengonsumsi/mengolah tanpa proses pembuangan getah.',
      methodLimits: isFauna
        ? 'Teknik penghalauan lapangan tidak dapat diandalkan untuk menghentikan satwa besar terluka atau terbiasa diberi makan manusia; kejadian demikian memerlukan penanganan otoritas BKSDA/pawangnya.'
        : 'Uji tempel atau pencicipan tradisional tidak selalu mendeteksi racun kronis maupun kerusakan organ tertunda (seperti toksin amatoxin pada jamur mematikan yang gejalanya baru muncul 6–24 jam kemudian).',
      prerequisites: isFauna
        ? 'Amati kondisi sekitar dari jauh sebelum melangkah ke semak tinggi, tebing kayu lapuk, atau perairan keruh; pastikan seluruh makanan dan sampah tertutup rapat.'
        : 'Bawa kaca pembesar/catatan ciri botani, pelajari spesies beracun lokal yang paling mirip dengan spesies target, dan jangan pernah memanen seluruh bagian populasi di satu titik.',
      idealVsRealGap: isFauna
        ? 'Di foto ilustrasi, ciri satwa tampak jelas dan diam. Di alam tropis nyata, satwa berkamuflase sempurna di balik serasah daun, bergerak cepat saat senja/malam, dan bereaksi defensif jika terinjak tanpa sengaja.'
        : 'Spesimen di buku gambar selalu menampilkan bunga dan buah lengkap, sedangkan di hutan tropis nyata sering hanya ditemukan daun atau batang tanpa bunga—menuntut keterampilan memeriksa pola duduk daun, urat daun, stipula, dan aroma getah.',
      safetyKnowledge: isFauna
        ? 'Waspadai satwa berbisa (Elapidae/Viperidae, kalajengking, tawon Vespa, ubur-ubur kotak, siput kerucut), penular rabies, dan parasit penghisap darah pembawa infeksi.'
        : 'Jangan mencicipi tumbuhan/jamur tak dikenal; lindungi mata dan kulit dari getah korosif (seperti pohon rengas, patah tulang, atau jelatang daun gatal).',
      verifiedParameters: isFauna
        ? 'Jarak aman minimum dari ular liar: 2–3 meter; lama cuci luka risiko rabies air mengalir + sabun: minimal 15 menit; larangan mutlak menyayat/mengisap/tourniquet mati pada gigitan ular.'
        : 'Verifikasi wajib minimal 3 ciri morfologi konsisten; bilas paparan getah/bulu iritan dengan air mengalir minimal 15 menit tanpa menggosok keras.',
      tools: isFauna
        ? [
            'Sepatu bot/tertutup tinggi, celana panjang tebal, dan tongkat pengaman pemeriksa semak',
            'Senter lapangan & buku catatan jejak/tanda keberadaan satwa',
            'Perlengkapan P3K khusus gigitan/sengatan (perban elastis, bidai imobilisasi, sabun, air bersih)',
            'Wadah kedap untuk menyimpan sisa sampah/pakan agar tidak mengundang satwa liar',
          ]
        : [
            'Kaca pembesar lapangan (10x), pisau lipat bersih, dan kantong spesimen berlabel',
            'Sarung tangan kain tebal/karet pelindung duri & getah iritan',
            'Buku catatan ciri morfologi (daun, batang, getah, habitat) & penggaris ukur',
            'Wadah bersih untuk pengolahan atau perendaman penghilang antinutrisi',
          ],
      altMethods: isFauna
        ? [
            'Gunakan pengusiran pasif (suara teratur, cahaya memantul, pagar vegetasi rapat, penutupan sumber air ternak) daripada kontak fisik langsung.',
            'Dalam pemantauan malam, dengarkan pola suara bioakustik dan periksa jejak pagi hari di tanah basah untuk memetakan jalur satwa secara aman.',
          ]
        : [
            'Jika spesies utama tidak tumbuh di daerah Anda, cari kerabat satu genus/famili aman yang diakui pengetahuan lokal setempat dengan standar verifikasi 3 ciri yang sama.',
            'Untuk arsip lapangan tanpa perangkat digital, buat spesimen kering (herbarium sederhana) memakai kertas koran dan pemberat berlabel lokasi.',
          ],
      realExamples: isFauna
        ? [
            'Warga desa penyangga hutan Sumatra dan Kalimantan menurunkan konflik beruang/gajah/ular secara drastis melalui pembersihan semak tepi rumah, kandang tertutup rapat, dan siskamling terkoordinasi.',
            'Kelompok nelayan dan penyelam terumbu karang memakai alas kaki pelindung karang untuk mencegah tusukan bulu babi serta ikan batu.',
          ]
        : [
            'Kelompok masyarakat desa memetakan lokasi tumbuhan pangan darurat dan tanaman obat aman sekaligus menandai pohon beracun seperti rengas di jalur pendakian.',
            'Petani agroforestri melestarikan bibit tumbuhan lokal bernilai guna melalui perbanyakan setek dan cangkok di kebun bibit desa.',
          ],
      mistakes: isFauna
        ? [
            'Menangkap atau berfoto dekat satwa liar berbisa/terluka karena mengira satwa tersebut jinak atau tidak berdaya.',
            'Menyayat luka gigitan ular atau memasang ikatan kencang yang merusak jaringan anggota tubuh.',
            'Membuang sisa makanan terbuka di area perkemahan atau dekat kandang ternak.',
          ]
        : [
            'Mengira tumbuhan yang dimakan burung atau kera otomatis aman dimakan mentah oleh manusia.',
            'Hanya mengandalkan satu nama daerah padahal satu nama lokal bisa berarti spesies berbeda di pulau lain.',
            'Menguliti kulit batang melingkar penuh (girdling) atau mencabut habis akar sehingga mematikan tumbuhan induk.',
          ],
      safetyWarnings: isFauna
        ? [
            'Satwa berbisa dan penular zoonosis (rabies, leptospirosis) berpotensi fatal; jangan pernah menangani ular liar atau mamalia liar agresif tanpa keahlian dan alat khusus.',
            'Masak seluruh daging hasil buruan/ternak legal hingga matang sempurna (>75°C) untuk memutus parasit.',
          ]
        : [
            'Berbagai tumbuhan dan jamur hutan mengandung toksin saraf, oksalat tajam, atau getah alergenik berat; hentikan kontak jika muncul gatal, perih, atau mati rasa.',
            'Jangan pernah memanen tumbuhan di pinggir jalan raya padat atau kawasan tercemar limbah.',
          ],
      emergencyAction: isFauna
        ? 'Bila tergigit ular berbisa: tenangkan korban, JANGAN berlari, pasang bidai imobilisasi sejajar anggota gerak tanpa tourniquet ketat, dan bawa segera ke RS berfasilitas SABU. Bila tergigit anjing/monyet, cuci luka air + sabun 15 menit lalu segera ke puskesmas untuk vaksin antirabies.'
        : 'Jika kulit/mata terkena getah beracun, bilas air bersih mengalir minimal 15 menit tanpa menggosok. Bila tertelan tumbuhan/jamur berbahaya, hentikan konsumsi, simpan sisa spesimen untuk identifikasi dokter, dan segera ke IGD.',
      indonesiaTips: [
        'Kenali perbedaan persebaran fauna dan flora antara zona Sunda (Sumatra-Jawa-Kalimantan), Wallacea (Sulawesi-NTT-Maluku), dan Sahul (Papua).',
        'Simpan nomor BKSDA daerah, damkar lokal, dan RS rujukan terdekat untuk penanganan darurat konflik satwa maupun keracunan biologis.',
      ],
    };
  }

  // 8. Default / Sains Terapan, Kimia, Hukum, Literasi, Pengarsipan, Komunitas (35..44, 49..50, 106..116, dll.)
  return {
    domainName: 'Sains Terapan, Literasi & Tata Kelola Komunitas Tangguh',
    mechanism:
      'Keberhasilan prosedur di bidang sains praktis, kimia rumah tangga aman, dokumentasi, maupun organisasi warga bertumpu pada keakuratan pengukuran, kepatuhan pada aturan keselamatan bahan/sosial, dan pencatatan berulang yang dapat diaudit.',
    whyItWorks:
      'Standarisasi takaran, prosedur tertulis terbuka, dan pembagian peran yang jelas mencegah kesalahan manusia (human error), konflik sumber daya, serta hilangnya pengetahuan penting ketika terjadi krisis komunikasi atau pergantian kader.',
    scientificBasis:
      'Prinsip metrologi, stoikiometri reaksi aman, serta teori komunikasi dan resiliensi sosial menunjukkan bahwa kelompok dengan dokumentasi terstruktur dan keterampilan terlatih mampu memulihkan fungsi layanan dasar berkali-kali lebih cepat dibanding kelompok yang bergantung pada improvisasi spontan.',
    requiredConditions:
      'Data dasar harus diverifikasi dari minimal dua sumber atau pengukuran langsung, setiap bahan kimia/logistik diberi label nama-tanggal-bahaya yang jelas, dan kesepakatan warga disusun secara inklusif.',
    failureCauses:
      'Kegagalan timbul akibat mencampur bahan kimia tanpa mengetahui reaksinya, mempercayai kabar burung tanpa verifikasi lapangan, mengandalkan ingatan satu orang tanpa catatan tertulis, atau mengabaikan kebutuhan kelompok rentan.',
    methodLimits:
      'Panduan komunitas dan sains terapan dasar tidak menggantikan putusan hukum resmi pengadilan, standar laboratorium bersertifikat, maupun otoritas negara dalam kasus pidana atau bencana berskala nasional.',
    prerequisites:
      'Siapkan buku log/papan catat tahan air, timbangan atau alat ukur terkalibrasi sederhana, serta sepakati mekanisme koordinasi sebelum langkah dimulai.',
    idealVsRealGap:
      'Dalam kondisi normal, rapat berjalan tenang, alat tulis lengkap, dan internet tersedia. Saat krisis nyata, listrik padam, emosi warga tinggi, dan informasi simpang siur—membutuhkan papan informasi fisik terpusat, penunjuk waktu mekanis, dan komunikasi tatap muka tenang berbasis fakta.',
    safetyKnowledge:
      'Dalam praktik kimia rumah tangga, DILARANG keras mencampur pemutih klorin (NaOCl) dengan asam/cuka atau amonia (menghasilkan gas klorin/kloramin mematikan); dalam tata kelola komunitas, lindungi mutlak perempuan, anak, lansia, dan penyandang disabilitas.',
    verifiedParameters:
      'Verifikasi informasi minimal dari 2 sumber independen sebelum disiarkan ke warga; setiap wadah bahan kimia wajib berlabel nama zat + tanggal + tanda bahaya; siapkan minimal 2 kader pengganti terlatih untuk setiap fungsi vital komunitas.',
    tools: [
      'Buku log tahan air / kartu indeks arsip, spidol permanen, dan papan informasi komunitas',
      'Alat ukur standar (penggaris, timbangan, gelas ukur, atau tabel konversi referensi)',
      'Perangkat komunikasi lokal (peluit, pengeras suara portabel, atau radio HT)',
      'Wadah kedap lembap & aman api untuk arsip dokumen vital warga',
    ],
    altMethods: [
      'Saat kertas dan listrik terbatas, gunakan papan kapur komunitas, arsip lisan terstruktur dalam musyawarah terjadwal, serta sistem pesan berantai antar-RT.',
      'Integrasikan prinsip manajemen modern dengan kearifan lokal gotong royong (Subak, Leuit, Mapalus, Sambatan) agar cepat dipatuhi warga.',
    ],
    realExamples: [
      'Kelompok warga di wilayah rawan gempa dan banjir menyelenggarakan pos logistik RT lengkap dengan catatan stok masuk-keluar dan daftar kelompok rentan.',
      'Kader pemuda desa mengarsipkan jadwal tanam, konversi satuan pupuk, dan modul belajar anak dalam perpustakaan darurat offline.',
    ],
    mistakes: [
      'Menyebarkan informasi darurat yang belum diverifikasi sehingga menimbulkan kepanikan massal.',
      'Mencampur cairan pemutih dengan cuka/pembersih kamar mandi berbasis asam atau amonia.',
      'Memusatkan seluruh catatan, kunci gudang, dan keahlian pada satu pengurus saja.',
    ],
    safetyWarnings: [
      'LARANGAN KIMIA FATAL: Jangan pernah mencampur natrium hipoklorit (pemutih) dengan cuka, asam klorida, atau amonia karena melepaskan gas beracun yang merusak paru-paru.',
      'Pastikan segala keputusan pembagian sumber daya dan pengamanan lingkungan menjunjung hak asasi dan keselamatan kelompok rentan.',
    ],
    emergencyAction:
      'Jika terjadi paparan gas kimia berbahaya, segera evakuasi ke udara terbuka berlawanan arah angin dan buka seluruh jendela/pintu dari luar. Jika timbul konflik sosial, hentikan eskalasi dan lakukan mediasi tenang berbasis fakta.',
    indonesiaTips: [
      'Budaya gotong royong Nusantara menjadi modal sosial terkuat dalam membangun ketangguhan desa secara inklusif dan berkelanjutan.',
      'Simpan cadangan arsip cetak anti-lembap dengan silika gel/kapur barus di wadah tertutup karena iklim tropis cepat merusak kertas.',
    ],
  };
}

export function buildDeepHowToOrWhatIfGuidance(
  item: ArticleCatalogItem,
  cat: CategoryMeta,
  cls: ArticleClassificationResult
): DeepDomainGuidance {
  const titleLower = item.title.toLowerCase();
  const profile = resolveSubDomainProfile(item.categoryId, cat.group, titleLower);
  const isWhatIf = cls.articleType === 'WHAT_IF';

  const basicExplanationBuilder = (target: ArticleCatalogItem, targetCat: CategoryMeta): string[] => {
    const paragraphs: string[] = [];
    if (target.conceptDefinition) {
      paragraphs.push(`Pengertian & Prinsip Dasar: ${target.conceptDefinition}`);
    } else {
      paragraphs.push(
        `Pengertian & Prinsip Dasar: ${target.title} dalam bidang ${profile.domainName} (${targetCat.name}) berlandaskan pemahaman bahwa ${target.summary} ${profile.mechanism}`
      );
    }
    paragraphs.push(
      `Cara Kerja & Alasan Keberhasilan: ${profile.whyItWorks} Secara ilmiah dan teknis, ${profile.scientificBasis}`
    );
    paragraphs.push(
      `Kondisi yang Diperlukan, Faktor Kegagalan & Batas Metode: Untuk menerapkan "${target.title}" secara andal, ${profile.requiredConditions} Sebaliknya, ${profile.failureCauses} Perlu diingat pula batas kemampuannya: ${profile.methodLimits}`
    );
    paragraphs.push(
      `Persiapan Awal, Kondisi Ideal vs Nyata & Keselamatan: ${profile.prerequisites} Mengenai celah kondisi lapangan, ${profile.idealVsRealGap} Terkait keselamatan kerja, ${profile.safetyKnowledge}`
    );
    return paragraphs;
  };

  const executionStepsBuilder = (
    target: ArticleCatalogItem,
    _targetCat: CategoryMeta,
    whatIfMode: boolean
  ): { stepNumber: number; heading: string; detail: string }[] => {
    if (whatIfMode) {
      return [
        {
          stepNumber: 1,
          heading: 'Tindakan Pertama & Penilaian Bahaya Seketika (10–30 Detik Awal)',
          detail: `Tujuan: menghentikan ancaman langsung dan mencegah bertambahnya korban saat menghadapi "${target.title}". Yang dilakukan: lakukan jeda 3 detik (S.T.O.P.), amati sumber bahaya aktif di sekitar (arus listrik, reruntuhan, api/asap, arus air, atau satwa berbahaya), lalu pastikan posisi penolong aman sebelum menyentuh objek atau korban. Alat/bahan: peluit darurat, senter, alas kaki tertutup, dan sarung tangan/kain bersih bila tersedia. Parameter terverifikasi: ${profile.verifiedParameters} Tanda berhasil: bahaya sekunder teridentifikasi dan Anda maupun korban tidak berada tepat di jalur ancaman langsung. Hindari: berlari panik membuta atau langsung memegang korban sengatan listrik/satwa berbisa. Jika tahap ini gagal atau bahaya terus meningkat: segera mundur ke jarak aman baru dan panggil bantuan suara/peluit sebelum mencoba lagi.`,
        },
        {
          stepNumber: 2,
          heading: 'Pengurangan Bahaya & Pemutusan Sumber Ancaman',
          detail: `Tujuan: memutus atau menjauhkan pemicu utama bahaya pada situasi "${target.title}". Yang dilakukan: matikan sumber energi/api/gas bila aman dijangkau, singkirkan penghalang berbahaya memakai alat bukan tangan kosong, atau pindah secepatnya keluar dari zona bahaya menuju titik aman terdekat. Alat/bahan: kain pelindung, kayu/plastik kering non-konduktif, masker/kain basah bila ada asap/abu, serta tas siaga bila harus evakuasi. Tanda berhasil: paparan aktif terhadap bahaya (api, gas, air bah, bisa, atau guncangan) berhenti bertambah. Hindari: menunda evakuasi demi menyelamatkan barang berharga atau menyalakan api/sakelar di area bocor gas. Jika gagal karena jalur utama tertutup: gunakan rute keluar cadangan, lantai lebih tinggi pada banjir/tsunami, atau cari titik perlindungan struktur kokoh terdekat.`,
        },
        {
          stepNumber: 3,
          heading: 'Perlindungan Diri & Stabilisasi Awal Korban/Kondisi',
          detail: `Tujuan: menjaga fungsi vital tubuh atau integritas lokasi hingga kondisi terkendali. Yang dilakukan: periksa kesadaran (AVPU), buka jalan napas, hentikan perdarahan dengan tekanan langsung, bilas area terpapar zat/racun, atau jaga suhu tubuh tetap hangat kering. Alat/bahan: kasa/kain bersih, air bersih layak bilas, bidai lurus bila cedera tulang/gigitan berbisa, dan selimut/pakaian kering. Parameter terverifikasi: ${profile.verifiedParameters} Tanda berhasil: korban tetap bernapas lancar, perdarahan melambat/berhenti, suhu tubuh stabil, dan tidak muncul gejala syok memburuk. Hindari: memberi minum korban setengah sadar, menyayat/mengisap luka gigitan ular, atau mengoles pasta gigi/mentega ke luka bakar. Jika stabilisasi awal tidak menunjukkan perbaikan dalam 10–15 menit: tingkatkan prioritas evakuasi medis dan jangan tinggalkan korban sendirian.`,
        },
        {
          stepNumber: 4,
          heading: 'Tindakan Lanjutan, Pencatatan & Pemantauan Berkala',
          detail: `Tujuan: mencegah komplikasi tertunda dan menyiapkan informasi akurat bagi tim penolong lanjutan. Yang dilakukan: pantau ulang tanda vital, warna kulit, kesadaran, serta pergeseran cuaca/lingkungan setiap 10–15 menit, lalu catat jam kejadian, tindakan yang sudah diberikan, dan barang/spesimen penyebab paparan. Alat/bahan: catatan kecil/pena atau penanda waktu di lokasi aman, serta persediaan oralit/air bersih untuk korban sadar penuh. Tanda berhasil: kondisi tetap stabil tanpa penurunan kesadaran atau bahaya susulan. Hindari: menganggap kondisi sudah selesai hanya karena gejala awal mereda sementara (seperti jeda antar-gelombang tsunami, gempa susulan, atau gejala racun tertunda). Jika muncul perburukan mendadak: ulangi pemeriksaan jalan napas/sirkulasi segera dan percepat langkah ke tahap rujukan darurat.`,
        },
        {
          stepNumber: 5,
          heading: 'Cara Memperoleh Bantuan & Rujukan Darurat Resmi',
          detail: `Tujuan: menyambungkan korban atau kelompok ke layanan penyelamatan profesional maupun fasilitas kesehatan terdekat. Yang dilakukan: kirim sinyal darurat standar (3 tiupan peluit berkala, radio VHF, atau hubungi 112 / 118 / 119 / Basarnas / BPBD lokal), berikan lokasi spesifik beserta jumlah korban serta tindakan awal yang sudah dilakukan, lalu siapkan akses tandu atau rute penjemputan yang jelas. Alat/bahan: peluit, radio komunikasi/HP darurat, senter sinyal, dan catatan kronologi kejadian. Tanda berhasil: lokasi dikonfirmasi tim penolong atau korban tiba dengan aman di posko/IGD medis. Hindari: memindahkan korban cedera leher/punggung dengan kendaraan sembarangan bila tidak terancam bahaya langsung. Jika jaringan komunikasi putus total: kirim dua orang pelari berpasangan ke posko/puskesmas/kantor desa terdekat sambil satu penolong tetap mendampingi korban.`,
        },
      ];
    }

    return [
      {
        stepNumber: 1,
        heading: `Persiapan Lokasi, Verifikasi Bahan & Pra-Cek Keselamatan (${target.title})`,
        detail: `Tujuan: memastikan seluruh syarat lingkungan dan alat terpenuhi sebelum mengeksekusi "${target.title}". Yang dilakukan: periksa kebersihan area kerja, siapkan alat utama serta alat pelindung diri, dan verifikasi kelayakan bahan baku dari tanda kerusakan, toksisitas, atau cacat fisik. Alat & bahan: ${profile.tools[0]}; ${profile.tools[1]}. Parameter terverifikasi: ${profile.verifiedParameters} Tanda berhasil: seluruh perlengkapan lengkap, area aman dari kontaminasi maupun bahaya lingkungan, dan bahan siap diproses. Hindari: memulai pengerjaan dengan alat tumpul/kotor atau di bawah kondisi cuaca/lingkungan tidak aman. Jika tahap gagal (alat atau bahan utama kurang): manfaatkan substitusi lokal teruji pada bagian Metode Alternatif sebelum melangkah ke tahap berikutnya.`,
      },
      {
        stepNumber: 2,
        heading: 'Penyiapan Komponen, Takaran & Pengaturan Parameter Awal',
        detail: `Tujuan: mengolah bahan mentah atau menyusun konfigurasi awal secara presisi. Yang dilakukan: cuci/bersihkan komponen atau lakukan penimbangan, pemotongan, penyusunan lapisan, maupun pengukuran tegangan/dimensi sesuai kebutuhan spesifik "${target.title}". Alat & bahan: ${profile.tools[2] ?? profile.tools[0]} dan alat ukur/takar sederhana yang tersedia. Parameter terverifikasi: gunakan takaran konsisten dan hanya terapkan angka yang terverifikasi (jangan menebak rasio bahan kimia, dosis, atau kapasitas beban listrik). Tanda berhasil: komponen tersusun rapi tanpa kebocoran, polaritas atau struktur dasar stabil, dan bahan siap masuk proses inti. Hindari: menyingkat proses pembersihan/pra-perlakuan awal yang berisiko merusak tahap inti. Jika gagal: bongkar dan bersihkan ulang komponen bermasalah sebelum energi, panas, atau beban diterapkan.`,
      },
      {
        stepNumber: 3,
        heading: `Pelaksanaan Inti Prosedur "${target.title}"`,
        detail: `Tujuan: menjalankan proses utama secara terkendali sesuai prinsip ilmiah dan teknisnya. Yang dilakukan: terapkan teknik inti secara bertahap dengan menjaga kestabilan suhu, aliran, ikatan, atau higienitas sepanjang proses tanpa tergesa-gesa; terapkan prinsip dasar: ${profile.whyItWorks} Alat & bahan: seluruh perangkat utama pada daftar peralatan di atas. Tanda berhasil: reaksi, struktur, atau keluaran proses berjalan stabil sesuai target (misalnya air jernih dan mendidih merata, sambungan kokoh tanpa panas berlebih, atau hasil olahan matang merata). Hindari: meninggalkan proses berisiko tinggi (api, perebusan, arus listrik) tanpa pengawasan atau mencampur zat terlarang. Jika gagal di tengah proses: hentikan sumber energi/aliran dengan aman, tunggu suhu/tekanan turun, evaluasi penyebab, lalu perbaiki titik kegagalan.`,
      },
      {
        stepNumber: 4,
        heading: 'Pengujian Hasil, Kalibrasi & Kontrol Kualitas',
        detail: `Tujuan: memastikan hasil penerapan "${target.title}" benar-benar aman, kuat, dan layak pakai sebelum digunakan penuh. Yang dilakukan: lakukan uji visual, uji fungsi bertahap dari beban/skala terendah, pemeriksaan kebocoran, atau verifikasi bau/kejernihan/kekokohan tanpa langsung menanggung risiko maksimal. Alat & bahan: buku catatan evaluasi, multimeter/alat uji bila teknis, serta wadah uji bersih. Parameter terverifikasi: pantau kondisi selama 10–15 menit awal pengoperasian atau pendinginan alami sebelum pengemasan. Tanda berhasil: tidak ada kebocoran, panas abnormal, retakan, bau menyimpang, atau ketidakstabilan. Hindari: langsung memakai hasil kerja untuk kebutuhan vital dalam volume penuh tanpa uji coba awal. Jika gagal uji: tandai hasil sebagai belum layak pakai dan ulangi perbaikan pada komponen yang menyimpang.`,
      },
      {
        stepNumber: 5,
        heading: 'Penyelesaian, Penyimpanan Higienis & Pemeliharaan Berkala',
        detail: `Tujuan: menjaga daya tahan hasil kerja dan kesiapan peralatan untuk penggunaan berikutnya. Yang dilakukan: beri label tanggal dan parameter penting pada wadah/perangkat, bersihkan serta keringkan seluruh perkakas sebelum disimpan, dan jadwalkan pemeriksaan rutin kondisi lapangan. Alat & bahan: wadah kedap udara/tahan air, label permanen, dan kain lap kering. Tanda berhasil: hasil tersimpan aman bebas lembap dan kontaminasi ulang, peralatan kembali bersih rapi di tempat semula. Hindari: menutup wadah pangan/arsip saat masih hangat atau menyimpan perkakas logam dan tali dalam keadaan basah berlumpur. Jika muncul tanda kerusakan atau kontaminasi selama penyimpanan: pisahkan segera batch yang terdampak dan lakukan sterilisasi atau perbaikan ulang.`,
      },
    ];
  };

  return {
    toolsBase: profile.tools,
    basicExplanationBuilder,
    executionStepsBuilder,
    altMethods: () => profile.altMethods,
    realExamples: () => profile.realExamples,
    mistakes: () => profile.mistakes,
    safetyWarnings: () => profile.safetyWarnings,
    emergencyAction: profile.emergencyAction,
    indonesiaTips: () => profile.indonesiaTips,
  };
}

function getFactValue(
  facts: { label: string; value: string }[] | undefined,
  patterns: RegExp
): string | undefined {
  if (!facts) return undefined;
  return facts.find((f) => patterns.test(f.label))?.value;
}

export function buildEncyclopedicWhatIsOrWhoIsContent(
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

  // 1) WHO IS (Tokoh Dunia, Ilmuwan, Penemu, Pemimpin, Pahlawan)
  if (cls.articleType === 'WHO_IS' || subtype === 'person') {
    const bidang = getFactValue(facts, /bidang|peran|disiplin/i);
    const wilayah = getFactValue(facts, /wilayah|lokasi|asal/i);
    const kontribusi = getFactValue(facts, /kontribusi|karya|penemuan|prestasi/i);
    const warisan = getFactValue(facts, /warisan|dampak|pengaruh/i);
    const tahun = item.dataYear ?? getFactValue(facts, /periode|tahun|masa/i);

    const learningObjectives = [
      `Mengenal profil lengkap ${item.title}${bidang ? ` dalam bidang ${bidang}` : ''} beserta latar belakang konteks zamannya.`,
      `Memahami karya utama, gagasan, dan peristiwa kunci yang membentuk kontribusinya bagi ilmu pengetahuan atau masyarakat.`,
      `Menelaah warisan pemikiran dan dampak historis tokoh tersebut yang masih relevan hingga masa kini.`,
    ];

    const basicExplanation: string[] = [
      `Nama Lengkap & Identitas Singkat: ${item.title} merupakan tokoh yang dikenal dalam kajian ${cat.name}${bidang ? ` dengan fokus utama pada bidang ${bidang}` : ''}. ${item.summary}`,
      `Latar Belakang, Konteks Zaman & Perjalanan Kiprah: ${wilayah ? `Aktivitas keilmuan atau perjuangannya berpusat di ${wilayah}` : `Kiprah hidupnya berlangsung pada lintasan sejarah yang terangkum dalam kategori ${cat.name}`}${tahun ? ` (periode acuan: ${tahun})` : ''}. ${item.conceptDefinition ? item.conceptDefinition : 'Perjalanan karier dan pendidikannya ditempa oleh tantangan ilmiah, sosial, atau politik pada masanya yang menuntut ketekunan pembuktian serta keberanian mengambil keputusan.'}`,
      `Karya Utama, Peristiwa Penting & Warisan: ${kontribusi ? `Kontribusi kuncinya mencakup: ${kontribusi}.` : `Gagasan dan tindakan nyatanya menjadi rujukan penting dalam perkembangan disiplin ${bidang ?? cat.name}.`} ${warisan ? `Pengaruh jangka panjangnya tercatat sebagai berikut: ${warisan}.` : 'Warisan keteladanan serta karyanya didokumentasikan dalam arsip sejarah dan literatur akademik terpercaya.'}`,
    ];

    const mistakesToAvoid = [
      `Mengutip tahun kelahiran, tahun peristiwa, atau pencapaian ${item.title} dari kutipan tidak terverifikasi tanpa memeriksa arsip biografi sejarah resmi.`,
      'Menilai tindakan dan keputusan tokoh sejarah terlepas dari konteks sosial, teknologi, dan keterbatasan informasi pada zamannya.',
      'Mencampuradukkan biografi tokoh dengan nama teori, hukum ilmiah, atau lokasi yang menggunakan namanya secara terpisah.',
    ];

    const indonesiaTips = cls.includeIndonesiaTips
      ? [
          `Dalam sejarah dan pendidikan nasional Indonesia, pemikiran serta keteladanan ${item.title} tercatat dalam arsip Perpustakaan Nasional RI, Museum Kebangkitan Nasional, maupun literatur sejarah kebangsaan.`,
          'Pengkajian profil tokoh Nusantara sangat baik bila disandingkan dengan konteks daerah asal serta peran masyarakat lintas pulau pada era pergerakan maupun pembangunan.',
        ]
      : [];

    return {
      learningObjectives,
      basicExplanation,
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

    const learningObjectives = [
      `Memahami profil kenegaraan ${item.title}${ibuKota ? ` beserta peran ibu kotanya (${ibuKota})` : ''} dan letaknya di ${kawasan ?? 'peta kawasan dunia'}.`,
      'Mengenali karakteristik geografis, pembagian wilayah utama, bahasa, mata uang, serta fakta terverifikasi tentang negara tersebut.',
      'Mengetahui konteks historis dan peran geopolitik atau budaya negara tersebut secara objektif.',
    ];

    const basicExplanation: string[] = [
      `Profil Resmi, Ibu Kota & Letak Geografis: ${item.title} adalah entitas negara berdaulat yang dibahas dalam ensiklopedia geografi dunia.${ibuKota ? ` Pusat pemerintahan dan ibu kota resminya berada di ${ibuKota}.` : ''}${kawasan ? ` Secara geografis, negara ini terletak di kawasan ${kawasan}.` : ''} ${item.summary}`,
      `Pemerintahan, Bahasa, Mata Uang & Data Terverifikasi: ${pemerintahan ? `Sistem tata negara yang berjalan adalah ${pemerintahan}. ` : ''}${bahasa ? `Bahasa resmi atau utama yang digunakan masyarakat meliputi ${bahasa}. ` : ''}${mataUang ? `Alat tukar resmi negara adalah ${mataUang}. ` : ''}${luas ? `Cakupan luas wilayah tercatat sebesar ${luas}. ` : ''}${populasi ? `Data populasi terindeks: ${populasi}${item.dataYear ? ` (tahun acuan ${item.dataYear})` : ''}.` : 'Rincian angka luas wilayah dan jumlah penduduk terbaru mengikuti data sensus nasional resmi serta rujukan PBB pada tabel fakta artikel ini.'}`,
      `Karakter Geografi, Wilayah & Konteks Sejarah: ${item.conceptDefinition ? item.conceptDefinition : `Bentang alam, iklim, dan pembagian administratif ${item.title} membentuk pola permukiman penduduk, jalur ekonomi, serta interaksi budayanya sepanjang sejarah modern maupun klasik.`} Rangkaian fakta terverifikasi disajikan pada tabel parameter untuk memudahkan perbandingan antarnegara secara offline.`,
    ];

    const mistakesToAvoid = [
      `Tertukar antara ibu kota administratif (${ibuKota ?? 'pusat pemerintahan'}) dengan kota terbesar atau pusat perdagangan negara tersebut bila keduanya berbeda kota.`,
      'Menganggap angka populasi atau batas administratif lama masih sama tanpa memperhatikan tahun acuan sensus yang tercantum.',
      'Menyamakan kondisi iklim dan bentang alam satu wilayah kecil dengan keseluruhan geografis negara tersebut.',
    ];

    const indonesiaTips = cls.includeIndonesiaTips
      ? [
          'Sebagai negara kepulauan terbesar di dunia dengan >17.000 pulau di garis khatulistiwa dan Cincin Api Pasifik, Indonesia memadukan sistem 38 provinsi dan keberagaman bahasa daerah di bawah bahasa persatuan Bahasa Indonesia.',
          'Pemahaman bentang alam Nusantara dan posisi silang antara Samudra Hindia dan Pasifik menjadi dasar penting bagi literasi geografi dan ketahanan wilayah nasional.',
        ]
      : [];

    return {
      learningObjectives,
      basicExplanation,
      mistakesToAvoid,
      safetyWarnings: [],
      emergencyAction: '',
      indonesiaTips,
    };
  }

  // 3) WHAT IS — CAPITAL / LOCATION (Ibu Kota, Kota, Provinsi, Gunung, Sungai, Taman Nasional)
  if (subtype === 'capital' || subtype === 'location') {
    const lokasi = getFactValue(facts, /negara|kawasan|letak|provinsi|wilayah/i);
    const populasi = getFactValue(facts, /populasi|penduduk/i);
    const karakter = getFactValue(facts, /geografi|ketinggian|bentang|peran|status/i);

    const learningObjectives = [
      `Mengenal letak geografis, status administratif, dan identitas utama ${item.title}.`,
      `Memahami latar belakang sejarah singkat serta karakter alam/geografis yang membentuk wilayah ini.`,
      'Menelaah ciri khas dan peran penting wilayah ini dalam konteks regional atau nasionalnya.',
    ];

    const basicExplanation: string[] = [
      `Letak Geografis & Status Wilayah: ${item.title} merupakan ${subtype === 'capital' ? 'ibu kota dan pusat pemerintahan penting' : 'wilayah geografis atau bentang alam penting'}${lokasi ? ` yang berada di ${lokasi}` : ''}. ${item.summary}`,
      `Sejarah Singkat, Tata Kelola & Kondisi Alam: ${item.conceptDefinition ? item.conceptDefinition : `Perkembangan ${item.title} tidak terlepas dari posisi strategis, topografi, serta dinamika sejarah permukiman dan administrasi di sekitarnya.`} ${karakter ? `Karakter geografis menonjol mencakup: ${karakter}. ` : ''}${populasi ? `Perkiraan data demografi/skala wilayah: ${populasi}${item.dataYear ? ` (${item.dataYear})` : ''}.` : ''}`,
      `Peran & Ciri Khas Utama: Selain menjadi titik rujukan peta dan navigasi regional, ${item.title} memiliki ciri khas ekologis, budaya, atau infrastruktur yang menjadikannya penting dipelajari dalam ensiklopedia geografi.`,
    ];

    const mistakesToAvoid = [
      'Menyamakan batas wilayah kota inti atau administratif resmi dengan luas wilayah aglomerasi metropolitan di sekitarnya.',
      'Mengutip data ketinggian, panjang sungai, atau populasi tanpa menyertakan tahun acuan sumber.',
    ];

    const safetyWarnings = cls.includeSafetySection
      ? [
          `PERINGATAN GEOGRAFIS & LINGKUNGAN ALAM (${item.title}): Kawasan pegunungan aktif, kaldera, zona sesar tektonik, atau pesisir rawan memiliki dinamika bahaya alam (erupsi, gas vulkanik, gempa, gelombang tinggi, atau cuaca ekstrem) yang wajib dipantau lewat status resmi otoritas geologi/BMKG/PVMBG setempat.`,
        ]
      : [];

    const indonesiaTips = cls.includeIndonesiaTips
      ? [
          `Dalam konteks geografi Indonesia, kajian terhadap ${item.title} perlu mempertimbangkan pengaruh musim monsun (hujan–kemarau), topografi kepulauan, serta rujukan peta resmi Badan Informasi Geospasial (BIG) dan BMKG.`,
        ]
      : [];

    return {
      learningObjectives,
      basicExplanation,
      mistakesToAvoid,
      safetyWarnings,
      emergencyAction: cls.includeSafetySection
        ? 'Pantau status aktivitas geologi resmi setempat (PVMBG/MAGMA Indonesia/USGS) dan patuhi radius zona aman yang ditetapkan sebelum mendekati kawasan berbahaya.'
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
          `Mengenali nama umum serta klasifikasi ilmiah ${wiki.commonName} (${wiki.latinName}) dari famili ${wiki.family}.`,
          `Memahami ciri fisik pembeda (${wiki.identifyingTraits}), habitat alami, serta peta sebarannya.`,
          `Mengetahui peran ekologis dan status konservasi (${wiki.conservationStatus}) ${wiki.commonName} di alam.`,
        ]
      : [
          `Memahami identitas biologis dan ciri pengenal utama mengenai "${item.title}" dalam kelompok ${kingdomLabel}.`,
          `Mengenali habitat alami, persebaran geografis, serta peran ekologisnya di alam.`,
          'Menghindari kekeliruan identifikasi dengan spesies lain yang memiliki kemiripan morfologi.',
        ];

    const basicExplanation: string[] = wiki
      ? [
          `Identitas Ilmiah & Ciri Fisik Utama: ${wiki.commonName} (nama ilmiah: ${wiki.latinName}, famili ${wiki.family}, ordo ${wiki.order}, kelas ${wiki.className}) adalah spesies ${kingdomLabel} yang memiliki ciri morfologi kunci berupa ${wiki.identifyingTraits}. ${item.summary}`,
          `Habitat Alami & Persebaran Geografis: Secara alami, ${wiki.commonName} menempati habitat ${wiki.habitat} dengan wilayah sebaran mencakup ${wiki.distribution}. Kondisi mikroklimat, ketersediaan pakan atau nutrisi substrat, dan struktur vegetasi sangat menentukan kerapatan populasinya.`,
          `Biologi, Peran Ekosistem & Status Konservasi: ${item.conceptDefinition ? `${item.conceptDefinition} ` : ''}Dalam keseimbangan alam, spesies ini ${wiki.ecologyAndRole}. Saat ini status perlindungannya tercatat sebagai ${wiki.conservationStatus}, sehingga pelestarian habitat aslinya menjadi kunci kelangsungan hidup jangka panjang.`,
        ]
      : [
          `Identitas Biologis & Ciri Pengenal: ${item.title} merupakan bahasan ensiklopedis mengenai ${kingdomLabel} dalam kategori ${cat.name}. ${item.summary}`,
          `Habitat, Persebaran & Peran Ekologis: ${item.conceptDefinition ? item.conceptDefinition : `Organisme yang dibahas berperan penting dalam jejaring ekologi tropis—baik sebagai produsen primer, penyerbuk, pemangsa alami pengendali populasi, maupun pengurai bahan organik di habitatnya.`}`,
          `Pelestarian & Identifikasi Cermat: Memahami ciri fisik dan perilaku biologisnya membantu pembaca membedakan spesies secara akurat tanpa mengandalkan penamaan daerah semata.`,
        ];

    const mistakesToAvoid = [
      wiki
        ? `Tertukar mengenali ${wiki.commonName} dengan kerabat lain dalam famili ${wiki.family} akibat hanya memperhatikan warna tanpa mengecek ${wiki.identifyingTraits}.`
        : 'Mengidentifikasi spesies biologis hanya berdasarkan nama lokal atau satu kemiripan warna tanpa memeriksa ciri morfologi dan habitatnya.',
      'Menganggap seluruh spesies dalam satu famili memiliki tingkat keamanan konsumsi atau perilaku yang sama.',
      'Mengganggu sarang, memanen berlebihan di habitat liar, atau memindahkan spesies asing ke ekosistem baru yang berpotensi menjadi invasif.',
    ];

    const safetyWarnings = cls.includeSafetySection
      ? subtype === 'fauna'
        ? [
            `PERINGATAN KESELAMATAN SATWA (${wiki?.commonName ?? item.title}): Spesies atau kelompok fauna ini memiliki potensi bahaya medis/fisik nyata (bisa, racun kontak, rahang kuat, sengatan, atau vektor penyakit). Jangan menyentuh, memprovokasi, atau menangani tanpa jarak aman dan perlengkapan pelindung.`,
          ]
        : [
            `PERINGATAN TOKSIKOLOGI FLORA/FUNGI (${wiki?.commonName ?? item.title}): Spesies atau kelompok ini mengandung senyawa toksik, getah iritan, duri tajam, atau alergen berbahaya. Dilarang mencicipi atau menyentuh langsung dengan tangan telanjang tanpa verifikasi ahli.`,
          ]
      : [];

    const indonesiaTips = cls.includeIndonesiaTips
      ? [
          wiki
            ? `Dalam biogeografi Indonesia (Paparan Sunda, Garis Wallace, dan Paparan Sahul), keberadaan maupun kerabat ${wiki.commonName} pada zona sebaran ${wiki.distribution} perlu dipantau selaras dengan peraturan konservasi satwa/tumbuhan nasional (KLHK & BRIN).`
            : `Di wilayah tropis Nusantara, kenali sebaran spesifik pulau serta status perlindungan hayati lokal pada bahasan "${item.title}" agar interaksi manusia dengan alam tetap aman dan lestari.`,
        ]
      : [];

    return {
      learningObjectives,
      basicExplanation,
      mistakesToAvoid,
      safetyWarnings,
      emergencyAction: cls.includeSafetySection
        ? subtype === 'fauna'
          ? 'Jika terjadi gigitan, sengatan, atau cedera serius akibat interaksi fauna berbahaya: jauhi lokasi serangan dengan tenang, lakukan imobilisasi/bilas bersih sesuai jenis paparan (jangan menyayat/mengisap luka), dan segera bawa ke fasilitas medis terdekat.'
          : 'Jika terkena getah/duri iritan: bilas air bersih mengalir minimal 15 menit tanpa digosok. Bila tertelan bagian beracun, hentikan segera, simpan sampel spesimen, dan bawa korban ke IGD.'
        : '',
      indonesiaTips,
    };
  }

  // 5) WHAT IS — HISTORY / GLOSSARY / GENERAL CONCEPT
  const contextLabel =
    subtype === 'history-event'
      ? 'sejarah dan peradaban'
      : subtype === 'glossary-term'
        ? 'istilah ilmiah dan referensi terminologi'
        : 'pengetahuan konsep dan ilmu terapan';

  const learningObjectives = [
    `Memahami definisi tepat dan ruang lingkup kajian mengenai "${item.title}" dalam ranah ${contextLabel}.`,
    `Mengenali latar belakang, prinsip kerja atau kronologi fakta di balik "${item.title}" secara objektif.`,
    'Menghindari kesalahpahaman istilah atau penyederhanaan keliru dalam penerapan maupun diskusi.',
  ];

  const basicExplanation: string[] = [
    `Definisi & Ruang Lingkup: ${item.title} adalah entri pengetahuan ensiklopedis dalam bidang ${cat.name}. ${item.conceptDefinition ? item.conceptDefinition : item.summary}`,
    `Uraian Konsep, Kronologi & Fakta Terverifikasi: ${item.conceptDefinition ? `${item.summary} ` : ''}${facts && facts.length > 0 ? `Parameter dan fakta terverifikasi untuk "${item.title}" mencakup ${facts.map((f) => `${f.label}: ${f.value}`).slice(0, 4).join('; ')}.` : `Topik ini berhubungan erat dengan kata kunci ${item.keywords.join(', ')} dan saling melengkapi dengan artikel-artikel lain dalam rumpun ${cat.group}.`}`,
    `Relevansi & Pemahaman Lanjutan: Memahami konsep "${item.title}" secara utuh memberikan landasan literasi yang kokoh sebelum pembaca mempelajari topik lanjutan atau penerapan praktisnya.`,
  ];

  const mistakesToAvoid = [
    `Menggunakan istilah "${item.title}" di luar definisi teknis atau konteks historis/ilmiahnya yang tepat.`,
    'Mengutip angka, tahun kejadian, atau klaim ilmiah tanpa merujuk ke sumber primer terverifikasi.',
  ];

  const safetyWarnings = cls.includeSafetySection
    ? [
        `PERINGATAN KESELAMATAN KONSEP/FENOMENA (${item.title}): Fenomena, bahan, atau penyakit yang dibahas memiliki risiko keselamatan nyata terhadap kesehatan manusia atau lingkungan; ikuti prosedur pencegahan dan rujukan resmi dari otoritas medis, kimia, atau kebencanaan terkait.`,
      ]
    : [];

  const indonesiaTips = cls.includeIndonesiaTips
    ? [
        `Dalam konteks Indonesia, kajian mengenai "${item.title}" selaras dengan kondisi tropis Nusantara serta dokumentasi lembaga nasional terkait (BRIN, BMKG, Kemenkes RI, atau arsip sejarah nasional).`,
      ]
    : [];

  return {
    learningObjectives,
    basicExplanation,
    mistakesToAvoid,
    safetyWarnings,
    emergencyAction: cls.includeSafetySection
      ? 'Apabila menghadapi kejadian nyata terkait bahaya yang dijelaskan pada entri ini, segera utamakan evakuasi menjauhi sumber ancaman dan hubungi layanan darurat atau fasilitas kesehatan terdekat.'
      : '',
    indonesiaTips,
  };
}
