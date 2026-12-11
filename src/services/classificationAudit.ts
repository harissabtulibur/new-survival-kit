import {
  ArticleCatalogItem,
  ArticleEntitySubtype,
  CategoryInventoryRow,
  CategoryMeta,
  FullCategoryInventoryReport,
  KnowledgeArticleType,
} from '../types/survival';
import { getCombinedCategories, getCombinedCatalog } from './catalogRegistry';

export interface ArticleClassificationResult {
  articleId: string;
  categoryId: number;
  isCat1To30: boolean;
  articleType: KnowledgeArticleType;
  entitySubtype: ArticleEntitySubtype;
  whatIfExceptionFlag: boolean;
  whatIfExceptionNote?: string;
  includeSafetySection: boolean;
  includeIndonesiaTips: boolean;
  visibleSectionIds: number[];
  needsContentDepthFix: boolean;
  needsClassificationReview: boolean;
  classificationReason: string;
}

const KNOWN_WORLD_CAPITALS = new Set([
  'tokyo',
  'london',
  'paris',
  'beijing',
  'washington',
  'moskow',
  'berlin',
  'roma',
  'madrid',
  'seoul',
  'bangkok',
  'kuala lumpur',
  'singapura',
  'hanoi',
  'manila',
  'jakarta',
  'canberra',
  'ottawa',
  'brasília',
  'brasilia',
  'kairo',
  'new delhi',
  'islamabad',
  'dhaka',
  'ankara',
  'athena',
  'wina',
  'lisabon',
  'amsterdam',
  'brussel',
  'stokholm',
  'oslo',
  'kopenhagen',
  'helsinki',
  'warsawa',
  'praha',
  'budapest',
  'bukares',
  'kyiv',
  'riyadh',
  'abu dhabi',
  'doha',
  'teheran',
  'baghdad',
  'yerusalem',
  'amman',
  'nairobi',
  'addis ababa',
  'rabat',
  'aljir',
  'tunis',
  'pretoria',
  'mexico city',
  'buenos aires',
  'santiago',
  'lima',
  'bogota',
  'havana',
  'wellington',
  'bern',
  'reikjavik',
  'reykjavík',
  'dublin',
]);

const BIOGRAPHY_CATEGORIES = new Set([371, 372, 423, 424, 459, 570]);
const COUNTRY_CATEGORIES = new Set([373, 425, 450, 451]);
const LOCATION_CATEGORIES = new Set([374, 410, 426, 432, 440, 452, 453, 454, 455, 456, 457]);
const HISTORY_CATEGORIES = new Set([375, 376, 377, 433, 460, 461, 571, 572, 573, 574, 575, 587, 602, 604]);
const GLOSSARY_CATEGORIES = new Set([615, 616, 617, 618, 619, 620, 621, 622, 623]);

const INDONESIA_RELEVANT_CATEGORIES = new Set([
  49, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135,
  136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151,
  152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167,
  168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183,
  184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199,
  200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215,
  216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231,
  232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247,
  248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262, 263,
  264, 265, 266, 267, 268, 269, 270, 271, 272, 273, 274, 275, 276, 277, 278, 279,
  280, 281, 282, 283, 284, 285, 286, 287, 288, 289, 290, 291, 292, 293, 294, 295,
  296, 297, 298, 299, 300, 301, 302, 303, 304, 305, 306, 307, 308, 309, 310, 311,
  312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324, 325, 326, 327,
  328, 329, 330, 331, 332, 333, 334, 335, 336, 337, 338, 339, 340, 341, 342, 343,
  344, 345, 346, 347, 348, 349, 350, 351, 352, 353, 354, 355, 356, 357, 358, 359,
  360, 361, 362, 363, 364, 365, 366, 367, 368, 369, 370, 372, 374, 376, 409, 412,
  413, 417, 420, 421, 422, 424, 426, 431, 432, 433, 434, 441, 442, 443, 444, 455,
  457, 483, 574, 575, 577, 585, 591, 596, 610, 611, 613,
]);

function isOverviewOrMetaArticle(titleLower: string): boolean {
  return (
    titleLower.includes('(artikel induk') ||
    titleLower.includes('(ikhtisar') ||
    titleLower.includes('(daftar') ||
    titleLower.includes('ikhtisar sistem') ||
    titleLower.startsWith('daftar ') ||
    titleLower.startsWith('konsep ') ||
    titleLower.startsWith('sejarah ') ||
    titleLower.startsWith('sistem 38 provinsi') ||
    titleLower.startsWith('provinsi di indonesia (') ||
    titleLower.startsWith('negara berdaulat di dunia (')
  );
}

function isWhatIfEmergencyOrientation(
  titleLower: string,
  summaryLower: string,
  categoryId: number
): boolean {
  // Explicit situational/emergency action markers
  const emergencyTitleMarkers =
    /\b(saat gempa|saat tsunami|saat banjir|saat erupsi|saat badai|saat petir|saat kebakaran|saat terjebak|terjebak reruntuhan|terjebak di|terseret arus|tersesat|kebocoran gas|korsleting|pertolongan pertama|penanganan darurat|penanganan keracunan|keracunan|tindakan darurat|gigitan ular|sengatan|terpapar daun gatal|terpapar pohon rengas|terpapar pestisida|luka bakar|pendarahan|patah tulang|tersedak|henti jantung|syok anafilaksis|hipotermia|heatstroke|serangan panas|penyakit ketinggian|ams, hape|tenggelam|evakuasi cepat|evakuasi vertikal|evakuasi saat|menghindari konflik|jika bertemu|bertemu satwa|bertemu hewan|beruang|harimau|buaya|serangan hiu|serangan babi|gagal napas|pingsan|kejang|diare akut|dehidrasi berat|whiteout|badai salju|puting beliung|longsor|banjir bandang|kebakaran rumah|kebakaran hutan|kebakaran gambut|menangani korban|protokol imobilisasi tekan|larangan fatal menyayat|pencegahan kontak & pertolongan awal|risiko bahaya & cara menghindari konflik|pertolongan pertama & penanganan darurat|menghadapi erupsi|menghadapi tsunami|menghadapi badai|darurat medis)\b/i;

  // Preventive / educational titles inside Cat 1-30 or general categories should stay HOW_TO unless acute emergency response
  const purelyPreventiveHowTo =
    /^(menyiapkan tas siaga|membuat |merakit |membangun |memasang |desain |rencana keluarga|peta evakuasi|mengajar anak|sistem peringatan dini|sistem siskamling|cara menyimpan|budidaya |menanam |memilih |teknik panen|penyimpanan, perbanyakan|tumbuhan penghenti|menangkap kerang|pencegahan |mengenali gejala)/i;

  if (
    purelyPreventiveHowTo.test(titleLower) &&
    !/^(pertolongan pertama|penanganan darurat|pencegahan kontak & pertolongan awal)/i.test(titleLower)
  ) {
    return false;
  }

  if (emergencyTitleMarkers.test(titleLower)) {
    return true;
  }

  // Category-specific emergency orientation check for Cat 1-30 / 31-300
  if (categoryId === 12 || categoryId === 67 || categoryId === 198 || categoryId === 299) {
    if (
      /(penanganan|pertolongan|darurat|gigitan|sengatan|keracunan|cedera|luka|patah|tersedak|sesak|syok|evakuasi|terjebak)/.test(
        titleLower
      )
    ) {
      return true;
    }
  }

  if (
    categoryId >= 27 &&
    categoryId <= 32 &&
    /(saat |ketika |jika |menghadapi |bertahan dari |terjebak|kebocoran|serangan|evakuasi.*saat|arus balik|rip current|hujan abu|awan panas)/.test(
      `${titleLower} ${summaryLower.slice(0, 140)}`
    )
  ) {
    return true;
  }

  return false;
}

function isProceduralHowTo(titleLower: string, summaryLower: string, categoryId: number): boolean {
  const proceduralPrefix =
    /^(cara |teknik |panduan |langkah |metode |membuat |merakit |membangun |memasang |memilih |menyiapkan |mengukur |menguji |mengolah |mengawetkan |mengeringkan |menyaring |mensterilkan |mendeteksi |membaca |menanam |budidaya |penyimpanan, perbanyakan|teknik panen|pembuatan |pengolahan |perawatan |perbaikan |pemeliharaan |desain dasar |pemanenan |perlindungan mata air|pemetaan |navigasi |menjahit |mengelas |menyambung |menanamkan |mengoperasikan |mengkalibrasi |penyaringan pasir|sistem penyediaan air|embung desa)/;

  if (proceduralPrefix.test(titleLower)) return true;

  if (categoryId <= 30) return true;

  // Cat 31-120 mostly HOW_TO except purely explanatory encyclopedia/law/reference overviews
  if (categoryId >= 31 && categoryId <= 120) {
    const explanatoryOnly =
      /^(mengapa |apa itu |memahami |dasar-dasar .* memahami|sel makhluk hidup|fotosintesis dan respirasi|sistem pencernaan|sistem imunitas|hak asasi manusia|hak-hak warga|kearifan lokal smong|sistem pengairan subak|arsitektur rumah adat|lumbung pangan tradisional|tabel konversi|referensi kode|kode isyarat darurat|aturan emas keselamatan kimia: zat)/;
    if (explanatoryOnly.test(titleLower)) {
      return false;
    }
    return true;
  }

  // Selected practical categories > 120
  if (
    categoryId === 156 ||
    categoryId === 159 ||
    categoryId === 248 ||
    categoryId === 249 ||
    categoryId === 264 ||
    categoryId === 607 ||
    categoryId === 608
  ) {
    if (
      /^(cara |teknik |membuat |merakit |membaca |mencangkok|okulasi|perbanyakan|penyerbukan buatan|pengeringan|desain|memilih|memasang|melakukan|rekayasa|irigasi|pengolahan|pembuatan|penyaringan|pemanenan|perlindungan mata air)/.test(
        titleLower
      )
    ) {
      return true;
    }
    if (
      /cara merakit|cara membuat|langkah pelaksanaan|langkah-langkah|metode konstruksi/.test(
        summaryLower.slice(0, 220)
      )
    ) {
      return true;
    }
  }

  return false;
}

function isBiographicalPerson(title: string, titleLower: string, summaryLower: string, categoryId: number): boolean {
  if (isOverviewOrMetaArticle(titleLower)) return false;

  // Expedition / event titles in Cat 570
  if (
    titleLower.includes('pelayaran ') ||
    titleLower.includes('ekspedisi ') ||
    titleLower.startsWith('kon-tiki')
  ) {
    return false;
  }

  if (BIOGRAPHY_CATEGORIES.has(categoryId)) {
    return true;
  }

  // Individual lifespan pattern like "Name (1791–1867)" or "(ca. 1550–1615)" or "(1934–)"
  const hasLifespan = /\(\s*(ca\.\s*)?\d{2,4}\s*[–-]\s*(\d{2,4}|sm|m|hilang|\s*)\s*(sm|m)?\s*\)/i.test(title);
  if (
    hasLifespan &&
    !/^(perang|pertempuran|revolusi|kerajaan|kekaisaran|kesultanan|letusan|piramida|kuil|candi|akropolis|koloseum|perjanjian|deklarasi|era |masa |peristiwa )/.test(
      titleLower
    )
  ) {
    return true;
  }

  if (
    /^(biografi|profil tokoh|dr\. |ir\. |prof\. |k\.h\. |sultan |laksamana |jenderal |komodor |bung |pangeran |raden |teuku |teungku |cut |nyai |sisingamangaraja|pattimura)/.test(
      titleLower
    ) &&
    !titleLower.includes('bandara') &&
    !titleLower.includes('universitas') &&
    !titleLower.includes('kesultanan') &&
    !titleLower.includes('kerajaan')
  ) {
    return true;
  }

  if (
    /ilmuwan (inggris|jerman|prancis|amerika|italia|rusia|swedia|belanda|polandia)|fisikawan|matematikawan|pahlawan nasional|penemu .* lahir|filsuf yunani|orator/.test(
      summaryLower.slice(0, 180)
    ) &&
    !titleLower.startsWith('hukum ') &&
    !titleLower.startsWith('teorema ') &&
    !titleLower.startsWith('diagram ')
  ) {
    return true;
  }

  return false;
}

function detectEntitySubtype(
  articleType: KnowledgeArticleType,
  item: ArticleCatalogItem,
  cat: CategoryMeta | undefined
): ArticleEntitySubtype {
  if (articleType === 'HOW_TO') return 'how-to';
  if (articleType === 'WHAT_IF') return 'what-if';
  if (articleType === 'WHO_IS') return 'person';

  const titleLower = item.title.toLowerCase();
  const summaryLower = item.summary.toLowerCase();

  if (item.wikiMeta) {
    if (item.wikiMeta.kingdom === 'Fungi') return 'fungi';
    if (item.wikiMeta.kingdom === 'Animalia') return 'fauna';
    if (item.wikiMeta.kingdom === 'Plantae') return 'flora';
  }

  if (cat?.group === 'Flora' || item.categoryId === 10 || item.categoryId === 11) {
    if (item.categoryId === 11 || titleLower.includes('jamur') || titleLower.includes('fungi') || titleLower.includes('cendawan')) {
      return 'fungi';
    }
    return 'flora';
  }
  if (cat?.group === 'Fauna' || item.categoryId === 48) {
    return 'fauna';
  }

  if (COUNTRY_CATEGORIES.has(item.categoryId) && !isOverviewOrMetaArticle(titleLower)) {
    return 'country';
  }

  if (LOCATION_CATEGORIES.has(item.categoryId) || item.articleKind === 'location') {
    const cleanCity = titleLower.replace(/\s*\([^)]*\)\s*/g, '').trim();
    if (
      KNOWN_WORLD_CAPITALS.has(cleanCity) ||
      summaryLower.includes('adalah ibu kota') ||
      summaryLower.includes('merupakan ibu kota') ||
      titleLower.includes('ibu kota')
    ) {
      return 'capital';
    }
    if (!isOverviewOrMetaArticle(titleLower)) {
      return 'location';
    }
  }

  if (HISTORY_CATEGORIES.has(item.categoryId) || item.articleKind === 'history') {
    return 'history-event';
  }

  if (GLOSSARY_CATEGORIES.has(item.categoryId)) {
    return 'glossary-term';
  }

  return 'concept';
}

function shouldIncludeSafetySection(
  articleType: KnowledgeArticleType,
  entitySubtype: ArticleEntitySubtype,
  item: ArticleCatalogItem,
  cat: CategoryMeta | undefined
): boolean {
  if (articleType === 'HOW_TO' || articleType === 'WHAT_IF') return true;
  if (articleType === 'WHO_IS') return false;
  if (entitySubtype === 'country' || entitySubtype === 'capital') return false;

  const text = `${item.title} ${item.summary} ${cat?.name ?? ''} ${item.wikiMeta?.identifyingTraits ?? ''} ${item.wikiMeta?.ecologyAndRole ?? ''}`.toLowerCase();

  // Geological / natural hazard locations (volcanoes, active faults, disaster landmarks)
  if (entitySubtype === 'location') {
    return /(gunung api|gunung berapi|vulkanik|kaldera|kawah aktif|tsunami|gempa|patahan aktif|sesar|krakatau|merapi|tambora|kelud|sinabung|semeru|agung|rinjani)/.test(
      text
    );
  }

  if (entitySubtype === 'history-event') {
    return /(letusan|supererupsi|tsunami|gempa|wabah|pandemi|bencana|radiasi|chernobyl|fukushima|bhopal)/.test(
      text
    );
  }

  // Flora / Fauna / Fungi: ONLY when venomous, toxic, thorny/irritant, predator, parasitic, or disease vector
  if (entitySubtype === 'flora' || entitySubtype === 'fungi' || entitySubtype === 'fauna') {
    return /(berbisa|beracun|mematikan|racun|toksin|toksik|alergen|berduri|mengiritasi|jelatang|rengas|upas|kecubung|komodo|buaya|hiu|pari|ubur-ubur|kalajengking|kelabang|laba-laba|tarantula|tawon|vespa|kobra|viper|weling|mamba|taipan|piton|harimau|beruang|babi hutan|lintah|pacet|caplak|nyamuk|vektor penyakit|rabies|zoonosis|jamur beracun|amanita|kandid|parasit|karnivora besar|katak racun|siput kerucut|ikan batu|belut listrik)/.test(
      text
    );
  }

  // Concepts / medical / chemical / disaster terms: only when real physical/biological/chemical safety risks exist
  if (entitySubtype === 'glossary-term') {
    return /(bencana|tsunami|erupsi|toksin|racun|patogen|radiasi pengion|hipotermia|heatstroke|henti jantung|sianosis|hipovolemia|syok|anafilaksis|asfiksia|bronkospasme|edema paru|pneumotoraks|hemotoraks|tamponade jantung|peritonitis|fraktur terbuka|sindrom kompartemen|torniket|koagulopati|hiponatremia|hipoglikemia|neurotoksin|hemotoksin|sitotoksin|botulisme|awan panas|lahar|likuefaksi|arus balik|korsleting|pirolisis)/.test(
      item.title.toLowerCase()
    );
  }

  return /(racun|toksik|toksikologi|korosif|mudah terbakar|ledakan|radiasi pengion|radiasi nuklir|paparan radiasi|tegangan tinggi|arus listrik|wabah|penularan|infeksi|patogen|virus|bakteri berbahaya|penyakit menular|zoonosis|kanker|hiv|tuberkulosis|malaria|demam berdarah|kolera|hepatitis|sepsis|polusi berat|gempa|tsunami|erupsi|longsor|banjir|kebakaran|zat yang tidak boleh dicampur|asam kuat|basa kuat)/.test(
    text
  );
}

function shouldIncludeIndonesiaTips(
  articleType: KnowledgeArticleType,
  entitySubtype: ArticleEntitySubtype,
  item: ArticleCatalogItem,
  cat: CategoryMeta | undefined
): boolean {
  if (articleType === 'HOW_TO' || articleType === 'WHAT_IF') return true;

  const text = `${item.title} ${item.summary} ${cat?.name ?? ''} ${item.wikiMeta?.distribution ?? ''} ${item.wikiMeta?.habitat ?? ''}`.toLowerCase();

  if (entitySubtype === 'country') {
    return item.title.toLowerCase().trim() === 'indonesia';
  }

  if (entitySubtype === 'capital' || entitySubtype === 'location') {
    if (INDONESIA_RELEVANT_CATEGORIES.has(item.categoryId)) return true;
    return /\b(indonesia|nusantara|jakarta|surabaya|bandung|yogyakarta|medan|makassar|denpasar|balikpapan|ikn|jawa|sumatra|kalimantan|sulawesi|papua|maluku|bali|lombok|flores|timor|nusa tenggara|aceh|selat sunda|selat malaka)\b/.test(
      text
    );
  }

  if (articleType === 'WHO_IS') {
    return (
      item.categoryId === 372 ||
      item.categoryId === 424 ||
      /\b(pahlawan nasional|indonesia|proklamasi|sumpah pemuda|majapahit|sriwijaya|wallacea|alfred russel wallace)\b/.test(
        `${item.title.toLowerCase()} ${item.summary.toLowerCase().slice(0, 180)}`
      )
    );
  }

  if (entitySubtype === 'flora' || entitySubtype === 'fauna' || entitySubtype === 'fungi') {
    if (INDONESIA_RELEVANT_CATEGORIES.has(item.categoryId)) return true;
    return /\b(indonesia|nusantara|tropis|asia tenggara|indo-malaya|papua|sulawesi|kalimantan|sumatra|jawa|bali|maluku|wallacea|pantropis)\b/.test(
      text
    );
  }

  if (entitySubtype === 'glossary-term') {
    return /\b(indonesia|nusantara|wallace|weber|paparan sunda|paparan sahul|tanah gambut|monsun|awan panas|lahar|gempa|tsunami|el nino|la nina|bnpb|bmkg|kemenkes|basarnas|pmi)\b/.test(
      `${item.title.toLowerCase()} ${item.summary.toLowerCase().slice(0, 180)}`
    );
  }

  if (INDONESIA_RELEVANT_CATEGORIES.has(item.categoryId)) return true;
  return /\b(indonesia|nusantara|iklim tropis|bnpb|bmkg|kemenkes|basarnas|pmi)\b/.test(text);
}

export function buildVisibleSectionIds(
  articleType: KnowledgeArticleType,
  includeSafetySection: boolean,
  includeIndonesiaTips: boolean
): number[] {
  if (articleType === 'HOW_TO' || articleType === 'WHAT_IF') {
    return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  }
  const sections = [1, 3, 7];
  if (includeSafetySection) sections.push(8);
  if (includeIndonesiaTips) sections.push(9);
  sections.push(10, 11);
  return sections;
}

const classificationCache = new Map<string, ArticleClassificationResult>();

export function classifyArticleKnowledge(
  item: ArticleCatalogItem,
  category?: CategoryMeta
): ArticleClassificationResult {
  const cacheKey = `${item.id}:${item.articleType ?? ''}:${item.categoryId}:${item.title}`;
  const cached = classificationCache.get(cacheKey);
  if (cached) return cached;

  const titleLower = item.title.toLowerCase();
  const summaryLower = item.summary.toLowerCase();
  const isCat1To30 = item.categoryId >= 1 && item.categoryId <= 30;

  let articleType: KnowledgeArticleType;
  let classificationReason = '';

  if (item.articleType) {
    articleType = item.articleType;
    classificationReason = `Klasifikasi eksplisit (${item.articleType})`;
  } else if (isCat1To30) {
    if (isWhatIfEmergencyOrientation(titleLower, summaryLower, item.categoryId)) {
      articleType = 'WHAT_IF';
      classificationReason =
        'Berada di Kategori 1–30 (Kelompok HOW TO) tetapi isi artikel berorientasi penanganan situasi darurat (WHAT IF) — ditandai pengecualian untuk tinjauan tanpa memindahkan kategori induk.';
    } else {
      articleType = 'HOW_TO';
      classificationReason = 'Panduan langkah bertahap dalam Kelompok Kategori 1–30 HOW TO.';
    }
  } else if (isBiographicalPerson(item.title, titleLower, summaryLower, item.categoryId)) {
    articleType = 'WHO_IS';
    classificationReason = 'Profil tokoh, ilmuwan, penemu, atau figur sejarah (WHO IS).';
  } else if (isWhatIfEmergencyOrientation(titleLower, summaryLower, item.categoryId)) {
    articleType = 'WHAT_IF';
    classificationReason = 'Panduan tindakan menghadapi kondisi darurat atau ancaman tertentu (WHAT IF).';
  } else if (isProceduralHowTo(titleLower, summaryLower, item.categoryId)) {
    articleType = 'HOW_TO';
    classificationReason = 'Panduan melakukan kegiatan atau keterampilan secara bertahap (HOW TO).';
  } else {
    articleType = 'WHAT_IS';
    classificationReason = 'Pengetahuan ensiklopedis mengenai konsep, objek, wilayah, atau spesies (WHAT IS).';
  }

  const entitySubtype = item.entitySubtype ?? detectEntitySubtype(articleType, item, category);
  const whatIfExceptionFlag = isCat1To30 && articleType === 'WHAT_IF';
  const whatIfExceptionNote = whatIfExceptionFlag
    ? `Pengecualian Tinjauan: Artikel #${item.id} berada di Kategori ${item.categoryId} (${category?.name ?? item.categoryName}) kelompok HOW TO, namun membahas respons situasi darurat (WHAT IF). Kategori induk tetap dipertahankan.`
    : undefined;

  const includeSafetySection = shouldIncludeSafetySection(articleType, entitySubtype, item, category);
  const includeIndonesiaTips = shouldIncludeIndonesiaTips(articleType, entitySubtype, item, category);
  const visibleSectionIds = buildVisibleSectionIds(
    articleType,
    includeSafetySection,
    includeIndonesiaTips
  );

  // Audit flags reflecting pre-revision baseline gaps vs template alignment:
  // 1) needsClassificationReview: true if Cat1-30 WHAT_IF exception OR Cat > 30 had historical blanket template mismatch
  const needsClassificationReview =
    whatIfExceptionFlag ||
    (item.categoryId > 30 &&
      (articleType === 'WHO_IS' ||
        articleType === 'WHAT_IF' ||
        (item.categoryId <= 120 && articleType === 'WHAT_IS') ||
        (item.categoryId > 120 && articleType === 'HOW_TO')));

  // 2) needsContentDepthFix: true if article relies on short summary (< 95 chars) or lacks verified manual curation/species metadata in non-wiki encyclopedic items
  const needsContentDepthFix =
    !item.isUserCreated &&
    (item.summary.trim().length < 95 ||
      ((articleType === 'HOW_TO' || articleType === 'WHAT_IF') && !item.domainFacts && !item.conceptDefinition) ||
      (item.categoryId > 120 && item.categoryId <= 300 && /Identifikasi Ciri.*Protokol/i.test(item.title)));

  const result: ArticleClassificationResult = {
    articleId: item.id,
    categoryId: item.categoryId,
    isCat1To30,
    articleType,
    entitySubtype,
    whatIfExceptionFlag,
    whatIfExceptionNote,
    includeSafetySection,
    includeIndonesiaTips,
    visibleSectionIds,
    needsContentDepthFix,
    needsClassificationReview,
    classificationReason,
  };

  if (classificationCache.size > 4000) {
    classificationCache.clear();
  }
  classificationCache.set(cacheKey, result);
  return result;
}

export function clearClassificationCache(): void {
  classificationCache.clear();
}

export function generateFullCategoryInventoryReport(
  categories: CategoryMeta[] = getCombinedCategories(),
  catalog: ArticleCatalogItem[] = getCombinedCatalog()
): FullCategoryInventoryReport {
  const catMap = new Map<number, CategoryMeta>();
  for (const c of categories) {
    catMap.set(c.id, c);
  }

  const byCat = new Map<number, ArticleCatalogItem[]>();
  for (const item of catalog) {
    const list = byCat.get(item.categoryId);
    if (list) list.push(item);
    else byCat.set(item.categoryId, [item]);
  }

  const globalTypeCounts: Record<KnowledgeArticleType, number> = {
    HOW_TO: 0,
    WHAT_IF: 0,
    WHAT_IS: 0,
    WHO_IS: 0,
  };
  const cat1To30WhatIfExceptions: FullCategoryInventoryReport['cat1To30WhatIfExceptions'] = [];
  let totalNeedsImprovement = 0;
  let totalNeedsReclassification = 0;

  const sortedCategories = [...categories].sort((a, b) => a.id - b.id);
  const rows: CategoryInventoryRow[] = sortedCategories.map((cat) => {
    const items = byCat.get(cat.id) ?? [];
    const countsByType: Record<KnowledgeArticleType, number> = {
      HOW_TO: 0,
      WHAT_IF: 0,
      WHAT_IS: 0,
      WHO_IS: 0,
    };
    const cat1To30WhatIfExceptionIds: string[] = [];
    const sampleImprovementTitles: string[] = [];
    const sampleReclassificationTitles: string[] = [];
    let needsImprovementCount = 0;
    let needsReclassificationCount = 0;

    for (const item of items) {
      const cls = classifyArticleKnowledge(item, cat);
      countsByType[cls.articleType]++;
      globalTypeCounts[cls.articleType]++;

      if (cls.whatIfExceptionFlag) {
        cat1To30WhatIfExceptionIds.push(item.id);
        cat1To30WhatIfExceptions.push({
          articleId: item.id,
          categoryId: cat.id,
          categoryName: cat.name,
          title: item.title,
          reason: cls.classificationReason,
        });
      }

      if (cls.needsContentDepthFix) {
        needsImprovementCount++;
        totalNeedsImprovement++;
        if (sampleImprovementTitles.length < 3) {
          sampleImprovementTitles.push(`#${item.id} ${item.title}`);
        }
      }

      if (cls.needsClassificationReview) {
        needsReclassificationCount++;
        totalNeedsReclassification++;
        if (sampleReclassificationTitles.length < 3) {
          sampleReclassificationTitles.push(`#${item.id} ${item.title} -> ${cls.articleType}`);
        }
      }
    }

    const presentTypes = (['HOW_TO', 'WHAT_IF', 'WHAT_IS', 'WHO_IS'] as KnowledgeArticleType[]).filter(
      (t) => countsByType[t] > 0
    );

    return {
      categoryId: cat.id,
      categoryName: cat.name,
      group: cat.group,
      isCat1To30HowToGroup: cat.id >= 1 && cat.id <= 30,
      articleCount: items.length,
      presentTypes,
      countsByType,
      cat1To30WhatIfExceptionIds,
      needsImprovementCount,
      needsReclassificationCount,
      sampleImprovementTitles,
      sampleReclassificationTitles,
    };
  });

  const cat1To30Count = sortedCategories.filter((c) => c.id >= 1 && c.id <= 30).length;

  return {
    generatedAt: new Date().toISOString(),
    totalCategories: sortedCategories.length,
    cat1To30Count,
    afterCat30Count: sortedCategories.length - cat1To30Count,
    totalArticles: catalog.length,
    countsByType: globalTypeCounts,
    cat1To30WhatIfExceptions,
    totalNeedsImprovement,
    totalNeedsReclassification,
    categories: rows,
  };
}
