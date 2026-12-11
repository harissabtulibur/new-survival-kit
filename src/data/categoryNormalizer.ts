import { CATEGORIES } from './categories';
import { ARTICLE_CATALOG, CATEGORY_STATS } from './catalog';
import {
  ArticleAuditRecord,
  ArticleCatalogItem,
  ArticleSectionContent,
  CustomCategoryRecord,
  NormalizedCategory,
} from '../types/survival';

export interface CategoryOverlapGroup {
  id: string;
  topic: string;
  categoryIds: number[];
  reason: string;
  recommendation: string;
}

export interface CanonicalTaxonomyEntry {
  canonicalName: string;
  domain: string;
  existingCategoryIds: number[];
  subcategories: string[];
  mergedAliases: string[];
  normalizationNote: string;
}

export interface CategorySimilarityMatch {
  id: number;
  name: string;
  matchType: 'exact' | 'alias' | 'similar';
  reason: string;
}

export function normalizeCatName(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\b(nusantara|indonesia|tropis|lokal|wikipedia|atlas|ensiklopedia|dasar|lanjutan)\b/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenizeCategory(name: string): string[] {
  const stop = new Set([
    'dan',
    'untuk',
    'di',
    'yang',
    'pada',
    'dari',
    'ke',
    'dalam',
    'serta',
    'flora',
    'fauna',
    'nusantara',
    'indonesia',
    'tropis',
    'wikipedia',
    'atlas',
  ]);
  return normalizeCatName(name)
    .split(' ')
    .filter((w) => w.length >= 4 && !stop.has(w));
}

// Compute real overlapping category pairs/clusters from the existing categories
export const CATEGORY_OVERLAP_MAP: Map<number, number[]> = new Map();
export const CATEGORY_OVERLAPS: CategoryOverlapGroup[] = (() => {
  const overlaps: CategoryOverlapGroup[] = [];
  const tokenToCatIds = new Map<string, number[]>();

  for (const cat of CATEGORIES) {
    const tokens = tokenizeCategory(cat.name);
    for (const tok of tokens) {
      const list = tokenToCatIds.get(tok) ?? [];
      if (!list.includes(cat.id)) list.push(cat.id);
      tokenToCatIds.set(tok, list);
    }
  }

  const seenPairs = new Set<string>();
  for (let i = 0; i < CATEGORIES.length; i++) {
    const a = CATEGORIES[i];
    const tokA = new Set(tokenizeCategory(a.name));
    if (tokA.size === 0) continue;

    for (let j = i + 1; j < CATEGORIES.length; j++) {
      const b = CATEGORIES[j];
      const tokB = Array.from(new Set(tokenizeCategory(b.name)));
      const shared = tokB.filter((t) => tokA.has(t));
      const sameNorm = normalizeCatName(a.name) === normalizeCatName(b.name);

      if (sameNorm || shared.length >= 2) {
        const key = `${a.id}-${b.id}`;
        if (seenPairs.has(key)) continue;
        seenPairs.add(key);

        const listA = CATEGORY_OVERLAP_MAP.get(a.id) ?? [];
        if (!listA.includes(b.id)) listA.push(b.id);
        CATEGORY_OVERLAP_MAP.set(a.id, listA);

        const listB = CATEGORY_OVERLAP_MAP.get(b.id) ?? [];
        if (!listB.includes(a.id)) listB.push(a.id);
        CATEGORY_OVERLAP_MAP.set(b.id, listB);

        overlaps.push({
          id: `ov-${a.id}-${b.id}`,
          topic: sameNorm ? a.name : shared.join(' · '),
          categoryIds: [a.id, b.id],
          reason: sameNorm
            ? `Nama kategori ternormalisasi identik ("${a.name}" vs "${b.name}")`
            : `Tumpang tindih topik pada kata kunci: ${shared.join(', ')}`,
          recommendation:
            'Pertahankan ID artikel yang ada sambil menautkan kedua kategori sebagai alias/relasi silang agar pencarian & direktori tetap menyatu.',
        });
      }
    }
  }

  return overlaps;
})();

export const CATEGORY_ALIASES = new Map<number, string[]>([
  [1, ['Sumber Air', 'Panen Hujan', 'Hidrologi Dasar']],
  [2, ['Filtrasi Air', 'Disinfeksi Air', 'SODIS', 'Bio-pasir']],
  [11, ['Mikologi', 'Fungi Pangan', 'Jamur Beracun', 'Jamur Makroskopis']],
  [12, ['P3K', 'Pertolongan Pertama', 'Medis Lapangan']],
  [17, ['PLTS', 'Fotovoltaik', 'Energi Matahari']],
  [22, ['Geografi Fisik', 'Iklim dan Cuaca', 'Meteorologi']],
  [25, ['Radio Darurat', 'VHF', 'HF', 'Komunikasi Off-Grid']],
  [28, ['Mitigasi Bencana', 'Gempa', 'Tsunami', 'Banjir']],
  [35, ['Kimia Dasar', 'Unsur Kimia', 'Senyawa Kimia', 'Reaksi Kimia']],
  [36, ['Biologi Dasar', 'Sel', 'Genetika', 'Evolusi', 'Taksonomi']],
  [94, ['Gunung Berapi', 'Vulkanologi', 'Mitigasi Erupsi']],
  [106, ['Matematika Terapan', 'Aljabar', 'Geometri', 'Statistika']],
  [107, ['Fisika Terapan', 'Mekanika', 'Termodinamika', 'Optika']],
  [110, ['Jaringan Komputer', 'Server Offline', 'Informatika']],
  [326, ['Kopi Gayo', 'Kopi Toraja', 'Teh Melati', 'Kakao Indonesia', 'Perkebunan Rakyat 001']],
  [336, ['Burung Air 001', 'Bangau', 'Kuntul', 'Pelikan']],
  [337, ['Burung Pemangsa Karnivora 001', 'Raptor', 'Elang', 'Rajawali']],
  [338, ['Burung Pemakan Serangga 001', 'Insektivora', 'Burung Kicau']],
  [344, ['Mamalia Kaki 4 Herbivora 001', 'Rusa', 'Rusa Bawean', 'Kijang', 'Kancil', 'Jerapah']],
  [411, ['Mamalia Kaki 4 Herbivora 002', 'Badak', 'Gajah Afrika', 'Zebra', 'Kuda Nil', 'Unta']],
  [412, ['Mamalia Kaki 4 Herbivora 003', 'Kuda Lokal', 'Sapi', 'Domba', 'Kelinci']],
  [413, ['Marsupial', 'Kuskus', 'Walabi', 'Kanguru Pohon', 'Koala']],
  [414, ['Karnivora Kecil 002', 'Kucing Bakau', 'Ajag', 'Serigala', 'Cheetah']],
  [415, ['Omnivora Darat', 'Trenggiling', 'Babi Hutan', 'Babirusa']],
  [416, ['Burung Pemangsa Karnivora 002', 'Alap-alap Kawah', 'Osprey', 'Kondor']],
  [417, ['Burung Pemakan Serangga 002', 'Pelatuk', 'Kirik-kirik', 'Prenjak', 'Srigunting']],
  [418, ['Burung Pemakan Nektar', 'Nektarivora', 'Burung Madu', 'Kolibri']],
  [419, ['Burung Laut & Penguin 002', 'Albatros', 'Flamingo', 'Penguin']],
  [420, ['Tumbuhan Perkebunan Rakyat 002', 'Karet', 'Kelapa', 'Tebu', 'Cengkih', 'Pala']],
  [421, ['Tumbuhan Perkebunan Rakyat 003', 'Nilam', 'Serai Wangi', 'Aren', 'Jambu Mete']],
  [422, ['Minuman Herbal', 'Wedang Secang', 'Teh Kelor', 'Teh Rosela', 'Bir Pletok']],
]);

/**
 * Normalisasi seluruh 40 bidang pengetahuan & kandidat subkategori tanpa membuat folder A-F atau 1-40.
 * Menggabungkan istilah sinonim sebagai alias, mempertahankan subkategori yang cakupannya berbeda,
 * dan menghubungkan ke ID kategori eksisting bila sudah tersedia.
 */
export const CANONICAL_NORMALIZED_TAXONOMY: CanonicalTaxonomyEntry[] = [
  {
    canonicalName: 'Tokoh dan Biografi',
    domain: 'Masyarakat & Ekonomi',
    existingCategoryIds: [371, 372, 423, 424],
    subcategories: [
      'Tokoh Dunia',
      'Tokoh Indonesia',
      'Ilmuwan',
      'Penemu dan Inovator',
      'Presiden dan Kepala Negara',
      'Raja dan Ratu',
      'Tokoh Militer',
      'Tokoh Agama & Keagamaan',
      'Filsuf dan Pemikir',
      'Penulis dan Sastrawan',
    ],
    mergedAliases: ['Tokoh agama', 'Tokoh keagamaan', 'Biografi Tokoh'],
    normalizationNote:
      'Menggabungkan "Tokoh agama" & "Tokoh keagamaan" menjadi "Tokoh Agama & Keagamaan", terhubung ke kategori #371–#372 & #423–#424.',
  },
  {
    canonicalName: 'Geografi & Wilayah',
    domain: 'Navigasi & Alam',
    existingCategoryIds: [22, 111, 373, 374, 425, 426],
    subcategories: [
      'Negara di Dunia',
      'Provinsi, Kabupaten & Kota Indonesia',
      'Kota Dunia & Metropolitan',
      'Ibu Kota Negara',
      'Pegunungan & Lembah',
      'Sungai, Danau, Laut & Samudra',
      'Pulau & Gurun',
    ],
    mergedAliases: ['Kota Indonesia', 'Kota dunia', 'Ibu kota', 'Ibu kota negara', 'Geografi Fisik'],
    normalizationNote:
      'Menyatukan "Ibu kota" & "Ibu kota negara" menjadi satu subkategori "Ibu Kota Negara" (#373–#374).',
  },
  {
    canonicalName: 'Sejarah',
    domain: 'Sains & Literasi',
    existingCategoryIds: [49, 375, 376, 433],
    subcategories: [
      'Zaman Prasejarah & Peradaban Kuno',
      'Kerajaan Nusantara & Dunia',
      'Abad Pertengahan & Renaisans',
      'Kolonialisme & Revolusi Industri',
      'Perang Dunia & Sejarah Modern',
      'Sejarah Indonesia (Kemerdekaan–Reformasi)',
    ],
    mergedAliases: ['Sejarah dunia', 'Sejarah modern', 'Sejarah Indonesia'],
    normalizationNote:
      'Menyatukan "Sejarah modern" dalam kronologi Sejarah Dunia tanpa membuat kategori terpisah (#375–#376).',
  },
  {
    canonicalName: 'Arkeologi & Naskah Kuno',
    domain: 'Sains & Literasi',
    existingCategoryIds: [49, 109, 377],
    subcategories: [
      'Situs Arkeologi & Candi',
      'Piramida & Kota Kuno',
      'Artefak & Epigrafi',
      'Naskah Kuno & Prasasti',
      'Fosil Purba',
    ],
    mergedAliases: ['Kota kuno', 'Pengarsipan Dokumen', 'Situs Bersejarah'],
    normalizationNote:
      'Menghubungkan pelestarian naskah kuno (#109) dengan situs arkeologi dan kota kuno.',
  },
  {
    canonicalName: 'Sosiologi & Demografi',
    domain: 'Masyarakat & Ekonomi',
    existingCategoryIds: [42, 43, 114],
    subcategories: [
      'Suku Bangsa & Antropologi',
      'Struktur Sosial & Komunitas',
      'Populasi & Demografi',
      'Urbanisasi & Migrasi Manusia',
    ],
    mergedAliases: ['Masyarakat', 'Organisasi Masyarakat', 'Etika Komunitas'],
    normalizationNote: 'Terhubung ke kategori eksisting #42, #43, #114.',
  },
  {
    canonicalName: 'Politik & Pemerintahan',
    domain: 'Masyarakat & Ekonomi',
    existingCategoryIds: [41],
    subcategories: [
      'Sistem Pemerintahan (Demokrasi, Monarki, Republik)',
      'Ideologi & Partai Politik',
      'Pemilihan Umum & Parlemen',
      'Hubungan Internasional & Diplomasi',
    ],
    mergedAliases: ['Kepala negara', 'Pemerintahan Mandiri'],
    normalizationNote:
      'Menghindari duplikasi "Kepala negara" dengan merujuk ke Lembaga Negara / Biografi.',
  },
  {
    canonicalName: 'Ekonomi & Keuangan',
    domain: 'Masyarakat & Ekonomi',
    existingCategoryIds: [41, 113],
    subcategories: [
      'Ekonomi Mikro & Makro',
      'Mata Uang & Perbankan',
      'Perdagangan & Investasi',
      'Perpajakan & Kewirausahaan',
      'Ekonomi Digital & Logistik Krisis',
    ],
    mergedAliases: ['Ekonomi Mandiri', 'Manajemen Logistik'],
    normalizationNote: 'Menghubungkan ekonomi dasar (#41) dan logistik (#113).',
  },
  {
    canonicalName: 'Hukum & Hak Asasi Manusia',
    domain: 'Masyarakat & Ekonomi',
    existingCategoryIds: [44],
    subcategories: [
      'Sistem Hukum & Peradilan',
      'Hukum Pidana & Perdata',
      'Hukum Internasional & Adat',
      'Hak Asasi Manusia & Kriminologi',
    ],
    mergedAliases: ['Hukum dan Hak Dasar', 'Kejahatan Siber'],
    normalizationNote: 'Memperluas cakupan #44 Hukum dan Hak Dasar.',
  },
  {
    canonicalName: 'Agama, Kepercayaan & Mitologi',
    domain: 'Sains & Literasi',
    existingCategoryIds: [43],
    subcategories: [
      'Agama Besar Dunia',
      'Kitab Suci & Tempat Ibadah',
      'Sejarah Agama & Tradisi Spiritual',
      'Mitologi Dunia & Nusantara',
    ],
    mergedAliases: ['Sejarah agama', 'Kepercayaan Lokal'],
    normalizationNote: 'Menyatukan kajian agama dan mitologi tanpa tumpang tindih dengan tokoh biografi.',
  },
  {
    canonicalName: 'Filsafat & Etika',
    domain: 'Sains & Literasi',
    existingCategoryIds: [38, 114],
    subcategories: [
      'Filsafat Barat & Timur',
      'Filsafat Nusantara',
      'Logika & Epistemologi',
      'Etika & Resolusi Konflik',
    ],
    mergedAliases: ['Logika Dasar', 'Etika Komunitas'],
    normalizationNote: 'Memadukan pemikiran filsafat dengan etika komunitas (#114).',
  },
  {
    canonicalName: 'Bahasa, Linguistik & Sistem Tulisan',
    domain: 'Sains & Literasi',
    existingCategoryIds: [38],
    subcategories: [
      'Bahasa Indonesia & Bahasa Daerah',
      'Bahasa Dunia',
      'Linguistik & Tata Bahasa',
      'Sistem Tulisan & Aksara Kuno',
    ],
    mergedAliases: ['Sistem tulisan', 'Bahasa kuno', 'Aksara Nusantara'],
    normalizationNote:
      'Menggabungkan kandidat "Sistem tulisan" dan "Bahasa kuno" menjadi "Sistem Tulisan & Aksara Kuno".',
  },
  {
    canonicalName: 'Sastra & Cerita Rakyat',
    domain: 'Sains & Literasi',
    existingCategoryIds: [38],
    subcategories: [
      'Novel, Cerpen & Puisi',
      'Drama & Teater',
      'Sastra Indonesia & Dunia',
      'Cerita Rakyat & Legenda',
    ],
    mergedAliases: ['Kesusastraan', 'Legenda Nusantara'],
    normalizationNote: 'Melengkapi literasi komunikasi dan budaya tertulis (#38).',
  },
  {
    canonicalName: 'Seni Rupa, Fotografi & Arsitektur',
    domain: 'Konstruksi & Perkakas',
    existingCategoryIds: [84, 85, 86],
    subcategories: [
      'Seni Lukis & Seni Patung',
      'Seni Tradisional & Kerajinan',
      'Fotografi & Desain Grafis',
      'Arsitektur Tradisional & Modern',
    ],
    mergedAliases: ['Bangunan Vernakular', 'Desain'],
    normalizationNote: 'Menautkan arsitektur dengan konstruksi vernakular (#84–#86).',
  },
  {
    canonicalName: 'Musik & Seni Pertunjukan',
    domain: 'Masyarakat & Ekonomi',
    existingCategoryIds: [116, 387, 434],
    subcategories: [
      'Musik Klasik, Tradisional & Modern',
      'Alat Musik Nusantara & Dunia',
      'Komposer & Musisi',
      'Genre Musik',
    ],
    mergedAliases: ['Pembuatan Alat Musik', 'Budaya Komunitas'],
    normalizationNote: 'Berbasis kategori #116, #387, dan #434.',
  },
  {
    canonicalName: 'Film & Sejarah Perfilman',
    domain: 'Masyarakat & Ekonomi',
    existingCategoryIds: [],
    subcategories: [
      'Sejarah Perfilman Dunia & Indonesia',
      'Genre & Produksi Film',
      'Animasi & Dokumenter',
      'Sutradara & Sinematografi',
    ],
    mergedAliases: ['Film dunia', 'Sejarah perfilman', 'Film Indonesia'],
    normalizationNote:
      'Menggabungkan "Film dunia" dan "Sejarah perfilman" ke dalam satu kategori terpadu.',
  },
  {
    canonicalName: 'Olahraga & Kebugaran',
    domain: 'Botani & Medis',
    existingCategoryIds: [68],
    subcategories: [
      'Sepak Bola, Bulu Tangkis & Atletik',
      'Bela Diri Tradisional & Modern',
      'Olahraga Air & Renang',
      'Olimpiade & Kebugaran Jasmani',
    ],
    mergedAliases: ['Kebugaran Darurat', 'Bela Diri'],
    normalizationNote: 'Terhubung dengan #68 Bela Diri & Keselamatan Pribadi.',
  },
  {
    canonicalName: 'Permainan Tradisional & Modern',
    domain: 'Masyarakat & Ekonomi',
    existingCategoryIds: [112],
    subcategories: [
      'Permainan Tradisional Nusantara',
      'Catur & Permainan Papan',
      'Permainan Kartu & Teka-Teki',
      'Sejarah Video Game',
    ],
    mergedAliases: ['Edukasi Anak', 'Gim Papan'],
    normalizationNote: 'Beririsan edukasi & psikomotorik anak (#112).',
  },
  {
    canonicalName: 'Pendidikan & Pedagogi',
    domain: 'Sains & Literasi',
    existingCategoryIds: [38, 112],
    subcategories: [
      'Pendidikan Anak Usia Dini–Menengah',
      'Pendidikan Tinggi & Riset',
      'Metode Belajar & Kurikulum',
      'Pendidikan Darurat',
    ],
    mergedAliases: ['Pendidikan dan Literasi', 'Pendidikan Anak'],
    normalizationNote: 'Menyatukan #38 dan #112 pada rumpun Pendidikan.',
  },
  {
    canonicalName: 'Psikologi & Kesehatan Mental',
    domain: 'Botani & Medis',
    existingCategoryIds: [15, 67],
    subcategories: [
      'Psikologi Umum & Kognitif',
      'Psikologi Perkembangan & Sosial',
      'Kesehatan Mental & Pemulihan Trauma',
      'Kepribadian & Manajemen Stres',
    ],
    mergedAliases: ['Kesehatan Mental', 'Psikologi Trauma'],
    normalizationNote: 'Berbasis kategori eksisting #15 dan #67.',
  },
  {
    canonicalName: 'Kedokteran & Anatomi Manusia',
    domain: 'Botani & Medis',
    existingCategoryIds: [12, 13, 14, 60, 61, 62, 63, 64, 65, 66, 393, 429],
    subcategories: [
      'Anatomi & Sistem Organ Manusia',
      'Penyakit Menular & Non-Menular',
      'Pertolongan Pertama & Bedah Dasar',
      'Kesehatan Masyarakat & Sanitasi',
    ],
    mergedAliases: ['Kesehatan dan Kebersihan', 'P3K', 'Medis Lapangan'],
    normalizationNote: 'Merangkul kategori medis lapangan & ensiklopedia anatomi #393/#429.',
  },
  {
    canonicalName: 'Farmakologi, Obat & Nutrisi',
    domain: 'Botani & Medis',
    existingCategoryIds: [69, 70, 129, 394],
    subcategories: [
      'Farmakologi Dasar & Obat Esensial',
      'Tanaman Obat Keluarga (TOGA)',
      'Gizi Makro, Vitamin & Mineral',
      'Diet Medis & Pencegahan Malnutrisi',
    ],
    mergedAliases: ['Obat-obatan', 'Nutrisi Darurat', 'TOGA'],
    normalizationNote: 'Menghubungkan farmasi konvensional dengan #129 TOGA.',
  },
  {
    canonicalName: 'Biologi, Sel & Ekosistem',
    domain: 'Flora',
    existingCategoryIds: [36, 48, 108, 395],
    subcategories: [
      'Biologi Sel & Genetika',
      'Evolusi & Taksonomi',
      'Ekosistem Hutan, Sungai & Terumbu Karang',
      'Restorasi Lahan & Konservasi',
    ],
    mergedAliases: ['Biologi Dasar', 'Ekologi Terapan', 'Rantai Makanan'],
    normalizationNote: 'Berbasis kategori #36, #48, #108, dan #395.',
  },
  {
    canonicalName: 'Botani & Flora',
    domain: 'Flora',
    existingCategoryIds: [121, 122, 123, 124, 125, 129, 301, 326, 420, 421, 422],
    subcategories: [
      'Tumbuhan Berbunga & Pohon Hutan',
      'Tanaman Pangan, Buah & Sayuran',
      'Perkebunan Rakyat (Kopi, Teh, Kakao, Rempah)',
      'Tumbuhan Langka, Beracun & Seduhan Herbal',
    ],
    mergedAliases: ['Botani Nusantara', 'Flora Nusantara', 'Wikipedia Flora', 'Tumbuhan Perkebunan Rakyat Indonesia'],
    normalizationNote: 'Mengindeks ratusan spesies flora & perkebunan pada #121–#160, #301–#335, & #420–#422.',
  },
  {
    canonicalName: 'Zoologi & Fauna',
    domain: 'Fauna',
    existingCategoryIds: [161, 336, 337, 338, 339, 340, 341, 344, 396, 411, 412, 413, 414, 415, 416, 417, 418, 419, 436, 437],
    subcategories: [
      'Mamalia Kaki Empat Herbivora, Marsupial & Karnivora',
      'Burung (Air, Pemangsa Karnivora, Insektivora, Nektarivora)',
      'Reptil, Amfibi, Ikan & Biota Laut',
      'Serangga, Arachnida & Satwa Langka',
    ],
    mergedAliases: ['Hewan laut', 'Ikan', 'Zoologi Nusantara', 'Wikipedia Fauna', 'Rusa dan Cervidae', 'Mamalia Kaki 4'],
    normalizationNote:
      'Memisahkan herbivora kaki empat (#344, #411–#412), marsupial (#413), karnivora (#414), omnivora (#415), serta seri burung (#336–#341, #416–#419) maksimal 60 artikel per kategori.',
  },
  {
    canonicalName: 'Mikrobiologi & Mikologi (Jamur)',
    domain: 'Botani & Medis',
    existingCategoryIds: [11, 118, 397],
    subcategories: [
      'Jamur Pangan & Jamur Beracun',
      'Bakteri & Archaea',
      'Virus, Protozoa & Alga',
      'Fermentasi & Probiotik',
    ],
    mergedAliases: ['Mikologi', 'Pengenalan Jamur', 'Jamur Makroskopis'],
    normalizationNote: 'Menyatukan #11, #118, dan #397.',
  },
  {
    canonicalName: 'Fisika & Mekanika',
    domain: 'Sains & Literasi',
    existingCategoryIds: [37, 107, 400, 438],
    subcategories: [
      'Mekanika Klasik & Fluida',
      'Termodinamika & Kalor',
      'Elektromagnetisme, Optika & Akustik',
      'Fisika Kuantum, Relativitas & Nuklir',
    ],
    mergedAliases: ['Fisika Terapan', 'Mekanika'],
    normalizationNote: 'Berbasis kategori #37, #107, #400, dan #438.',
  },
  {
    canonicalName: 'Kimia & Material',
    domain: 'Sains & Literasi',
    existingCategoryIds: [35, 399, 428],
    subcategories: [
      'Unsur Kimia & Tabel Periodik',
      'Kimia Organik & Anorganik',
      'Kimia Fisik, Analitik & Biokimia',
      'Reaksi Kimia & Keselamatan Bahan',
    ],
    mergedAliases: ['Kimia Dasar', 'Unsur Kimia', 'Senyawa Kimia'],
    normalizationNote: 'Berbasis kategori #35, #399, dan #428.',
  },
  {
    canonicalName: 'Matematika & Statistika',
    domain: 'Sains & Literasi',
    existingCategoryIds: [106, 401, 439],
    subcategories: [
      'Aritmetika, Aljabar & Geometri',
      'Trigonometri & Kalkulus',
      'Statistika & Probabilitas',
      'Logika Matematika & Survei Lapangan',
    ],
    mergedAliases: ['Matematika Terapan', 'Statistika'],
    normalizationNote: 'Berbasis kategori #106, #401, dan #439.',
  },
  {
    canonicalName: 'Astronomi & Antariksa',
    domain: 'Navigasi & Alam',
    existingCategoryIds: [21, 103, 398, 427],
    subcategories: [
      'Tata Surya, Matahari & Planet',
      'Bulan, Bintang & Rasi Selatan',
      'Galaksi, Nebula & Lubang Hitam',
      'Eksoplanet & Teknologi Antariksa',
    ],
    mergedAliases: ['Navigasi Bintang', 'Ilmu Antariksa'],
    normalizationNote: 'Memperluas navigasi bintang (#103) ke astronomi modern (#398, #427).',
  },
  {
    canonicalName: 'Ilmu Bumi, Vulkanologi & Iklim',
    domain: 'Navigasi & Alam',
    existingCategoryIds: [91, 92, 94, 95, 99, 100, 104, 105],
    subcategories: [
      'Geologi, Batuan & Mineralogi',
      'Tektonik Lempeng & Gempa Bumi',
      'Vulkanologi & Gunung Berapi',
      'Meteorologi, Iklim & Oseanografi',
    ],
    mergedAliases: ['Gunung berapi', 'Vulkanologi', 'Gempa bumi', 'Mitigasi Kekeringan'],
    normalizationNote:
      'Menggabungkan "Gunung berapi" dan "Vulkanologi" menjadi "Vulkanologi & Gunung Berapi" (#94).',
  },
  {
    canonicalName: 'Ilmu Komputer & Kecerdasan Buatan',
    domain: 'Energi & Teknik',
    existingCategoryIds: [110, 402, 430],
    subcategories: [
      'Perangkat Keras & Sistem Operasi',
      'Algoritma & Pemrograman',
      'Basis Data & Struktur Data',
      'Kecerdasan Buatan & Pembelajaran Mesin',
    ],
    mergedAliases: ['Informatika', 'Pemrograman', 'Server Offline'],
    normalizationNote: 'Terhubung dengan infrastruktur komputasi lokal #110.',
  },
  {
    canonicalName: 'Jaringan Internet & Keamanan Siber',
    domain: 'Energi & Teknik',
    existingCategoryIds: [25, 26, 110],
    subcategories: [
      'Protokol Jaringan & TCP/IP',
      'Wi-Fi, Radio & Serat Optis',
      'Web, Browser & Server Lokal',
      'Keamanan Siber & Kriptografi',
    ],
    mergedAliases: ['Jaringan Komputer', 'Komunikasi Darurat', 'Internet'],
    normalizationNote: 'Menghubungkan #25, #26, dan #110.',
  },
  {
    canonicalName: 'Teknik & Rekayasa',
    domain: 'Energi & Teknik',
    existingCategoryIds: [16, 19, 20, 71, 72, 73, 78, 83],
    subcategories: [
      'Teknik Sipil & Struktur',
      'Teknik Mesin & Metalurgi',
      'Teknik Elektro & Elektronika',
      'Teknik Kimia, Material & Robotika',
    ],
    mergedAliases: ['Rekayasa Material', 'Elektronika Dasar'],
    normalizationNote: 'Merangkum bidang teknik terapan pada #16–#20 dan #71–#83.',
  },
  {
    canonicalName: 'Transportasi & Maritim',
    domain: 'Energi & Teknik',
    existingCategoryIds: [117],
    subcategories: [
      'Transportasi Darat & Kereta Api',
      'Penerbangan & Pesawat',
      'Perkapalan & Transportasi Air',
      'Kendaraan Listrik & Logistik',
    ],
    mergedAliases: ['Pembuatan Perahu', 'Transportasi Air'],
    normalizationNote: 'Berbasis #117 Pembuatan Perahu & Transportasi Air.',
  },
  {
    canonicalName: 'Energi & Kelistrikan Off-Grid',
    domain: 'Energi & Teknik',
    existingCategoryIds: [17, 18, 74, 75, 76, 77, 405, 435],
    subcategories: [
      'Energi Surya (PLTS) & Baterai',
      'Energi Angin, Air & Panas Bumi',
      'Energi Nuklir & Bahan Bakar Fosil',
      'Biogas & Efisiensi Energi',
    ],
    mergedAliases: ['PLTS', 'Fotovoltaik', 'Energi Alternatif'],
    normalizationNote: 'Berbasis kategori energi terbarukan #17, #18, #74–#77, #405, dan #435.',
  },
  {
    canonicalName: 'Pertanian, Agroforestri & Permakultur',
    domain: 'Air & Pangan',
    existingCategoryIds: [5, 6, 52, 53, 54, 55, 56],
    subcategories: [
      'Pertanian Pangan & Hortikultura',
      'Hidroponik & Akuaponik',
      'Permakultur & Pengolahan Tanah',
      'Irigasi & Pengendalian Hama Terpadu',
    ],
    mergedAliases: ['Permakultur', 'Hidroponik', 'Pertanian Mandiri'],
    normalizationNote: 'Berbasis kategori #5, #6, dan #52–#56.',
  },
  {
    canonicalName: 'Peternakan, Perikanan & Akuakultur',
    domain: 'Air & Pangan',
    existingCategoryIds: [4, 7, 57, 58, 59],
    subcategories: [
      'Peternakan Unggas & Ruminansia',
      'Budidaya Ikan Air Tawar & Tambak',
      'Pemeliharaan Lebah & Pakan Ternak',
      'Penangkapan Ikan Berkelanjutan',
    ],
    mergedAliases: ['Peternakan Mandiri', 'Budidaya Ikan'],
    normalizationNote: 'Berbasis kategori #4, #7, dan #57–#59.',
  },
  {
    canonicalName: 'Kuliner, Bahan Pangan & Pengawetan',
    domain: 'Air & Pangan',
    existingCategoryIds: [3, 8, 9, 119, 143, 408, 431],
    subcategories: [
      'Masakan Indonesia & Nusantara',
      'Masakan Asia, Eropa, Afrika & Amerika',
      'Rempah-Rempah, Bahan Makanan & Minuman',
      'Fermentasi & Pengawetan Pangan',
    ],
    mergedAliases: ['Memasak Off-Grid', 'Pengawetan Makanan', 'Fermentasi Nusantara', 'Kuliner Nusantara'],
    normalizationNote: 'Menghubungkan #8, #9, #119, #143, #408, dan #431.',
  },
  {
    canonicalName: 'Pertukangan, Perkakas & Bengkel',
    domain: 'Konstruksi & Perkakas',
    existingCategoryIds: [81, 82, 83, 87, 88, 102],
    subcategories: [
      'Pertukangan Kayu & Perabot',
      'Pandai Besi & Pengerjaan Logam',
      'Perbaikan Peralatan & Plambing',
      'Keselamatan Kerja Bengkel',
    ],
    mergedAliases: ['Tukang Kayu', 'Keselamatan Bengkel', 'Perkakas Tangan'],
    normalizationNote: 'Berbasis #81–#88 dan #102.',
  },
  {
    canonicalName: 'Pariwisata, Museum & Cagar Budaya',
    domain: 'Masyarakat & Ekonomi',
    existingCategoryIds: [49, 109, 409, 410, 432, 440],
    subcategories: [
      'Taman Nasional & Ekowisata',
      'Museum & Arsip Sejarah',
      'Situs Warisan Dunia UNESCO',
      'Pelestarian Cagar Budaya Nusantara',
    ],
    mergedAliases: ['Cagar budaya', 'Keajaiban dunia', 'Taman Nasional', 'Warisan UNESCO'],
    normalizationNote:
      'Menautkan taman nasional (#432), museum (#409), dan situs warisan budaya UNESCO (#440).',
  },
];

export const ALL_NORMALIZED_DOMAINS = [
  'Semua',
  'Air & Pangan',
  'Botani & Medis',
  'Flora',
  'Fauna',
  'Energi & Teknik',
  'Konstruksi & Perkakas',
  'Navigasi & Alam',
  'Bencana & Keselamatan',
  'Sains & Literasi',
  'Masyarakat & Ekonomi',
] as const;

export function findSimilarCategory(
  candidateName: string,
  customCategories: CustomCategoryRecord[] = []
): CategorySimilarityMatch | null {
  const clean = candidateName.trim();
  if (!clean) return null;
  const cleanLower = clean.toLowerCase();
  const cleanNorm = normalizeCatName(clean);

  // Check built-in categories
  for (const cat of CATEGORIES) {
    if (cat.name.toLowerCase() === cleanLower) {
      return {
        id: cat.id,
        name: cat.name,
        matchType: 'exact',
        reason: `Kategori "${cat.name}" (#${cat.id}) sudah ada persis di database.`,
      };
    }
    const aliases = CATEGORY_ALIASES.get(cat.id) ?? [];
    if (
      aliases.some(
        (a) =>
          a.toLowerCase() === cleanLower ||
          (cleanNorm.length >= 4 && normalizeCatName(a) === cleanNorm)
      )
    ) {
      return {
        id: cat.id,
        name: cat.name,
        matchType: 'alias',
        reason: `"${clean}" sudah terdaftar sebagai alias dari kategori #${cat.id} "${cat.name}".`,
      };
    }
    if (cleanNorm && normalizeCatName(cat.name) === cleanNorm) {
      return {
        id: cat.id,
        name: cat.name,
        matchType: 'similar',
        reason: `Memiliki makna dasar yang sama dengan kategori #${cat.id} "${cat.name}".`,
      };
    }
  }

  // Check canonical taxonomy mergedAliases & canonical names
  for (const tax of CANONICAL_NORMALIZED_TAXONOMY) {
    const refId = tax.existingCategoryIds[0] ?? 0;
    if (
      tax.canonicalName.toLowerCase() === cleanLower ||
      (cleanNorm.length >= 4 && normalizeCatName(tax.canonicalName) === cleanNorm)
    ) {
      return {
        id: refId,
        name: tax.canonicalName,
        matchType: 'similar',
        reason: `Nama ini identik dengan bidang kanonik "${tax.canonicalName}".`,
      };
    }
    if (
      tax.mergedAliases.some(
        (a) =>
          a.toLowerCase() === cleanLower ||
          (cleanNorm.length >= 4 && normalizeCatName(a) === cleanNorm)
      )
    ) {
      return {
        id: refId,
        name: tax.canonicalName,
        matchType: 'alias',
        reason: `"${clean}" sudah digabungkan sebagai alias pada "${tax.canonicalName}".`,
      };
    }
  }

  // Check custom categories
  for (const cc of customCategories) {
    if (cc.name.toLowerCase() === cleanLower) {
      return {
        id: cc.id,
        name: cc.name,
        matchType: 'exact',
        reason: `Kategori kustom "${cc.name}" (#${cc.id}) sudah dibuat.`,
      };
    }
    if (
      cc.aliases.some(
        (a) =>
          a.toLowerCase() === cleanLower ||
          (cleanNorm.length >= 4 && normalizeCatName(a) === cleanNorm)
      )
    ) {
      return {
        id: cc.id,
        name: cc.name,
        matchType: 'alias',
        reason: `"${clean}" sudah terdaftar sebagai alias dari #${cc.id} "${cc.name}".`,
      };
    }
  }

  return null;
}

export function buildNormalizedCategories(
  generatedArticles: Map<string, ArticleSectionContent>,
  auditRecords: Map<string, ArticleAuditRecord>,
  customCategories: CustomCategoryRecord[] = [],
  customCatalog: ArticleCatalogItem[] = [],
  persistedIds?: Set<string>
): NormalizedCategory[] {
  const customByCat = new Map<number, ArticleCatalogItem[]>();
  for (const ci of customCatalog) {
    const arr = customByCat.get(ci.categoryId) ?? [];
    arr.push(ci);
    customByCat.set(ci.categoryId, arr);
  }

  const baseCats: NormalizedCategory[] = CATEGORIES.map((cat) => {
    const baseItems = CATEGORY_STATS.get(cat.id)?.items ?? [];
    const extraItems = customByCat.get(cat.id) ?? [];
    const items = extraItems.length > 0 ? [...baseItems, ...extraItems] : baseItems;

    let verifiedCount = 0;
    let needsCorrectionCount = 0;
    let needsSourceCount = 0;
    let duplicateCount = 0;
    let incompleteCount = 0;

    for (const item of items) {
      const audit = auditRecords.get(item.id);
      const art = generatedArticles.get(item.id);
      const isPersisted = Boolean(art || persistedIds?.has(item.id));
      const status =
        audit?.status ??
        art?.verificationStatus ??
        item.imageRecord?.verificationStatus ??
        'NOT_CHECKED';

      if (status === 'VERIFIED') verifiedCount++;
      else if (
        status === 'NEEDS_CORRECTION' ||
        status === 'IMAGE_MISMATCH' ||
        status === 'BROKEN_LINK'
      ) {
        needsCorrectionCount++;
      } else if (status === 'NEEDS_SOURCE' || status === 'IMAGE_MISSING') {
        needsSourceCount++;
      } else if (status === 'DUPLICATE') {
        duplicateCount++;
      } else if (status === 'INCOMPLETE' || !isPersisted) {
        incompleteCount++;
      }
    }

    const baseAliases = CATEGORY_ALIASES.get(cat.id) ?? [];
    const autoAlias = cat.isWikiAtlas
      ? ['Wikipedia Spesies', cat.group === 'Flora' ? 'Botani Nusantara' : 'Zoologi Nusantara']
      : [];

    return {
      id: cat.id,
      name: cat.name,
      normalizedName: cat.name.trim(),
      domain: cat.group,
      description: cat.description,
      aliases: Array.from(new Set([...baseAliases, ...autoAlias])),
      overlappingCategoryIds: CATEGORY_OVERLAP_MAP.get(cat.id) ?? [],
      articleCount: items.length,
      verifiedCount,
      needsCorrectionCount,
      needsSourceCount,
      duplicateCount,
      incompleteCount,
      isWikiAtlas: cat.isWikiAtlas,
    };
  });

  const extraCats: NormalizedCategory[] = customCategories.map((cc) => {
    const items = customByCat.get(cc.id) ?? [];
    let verifiedCount = 0;
    let needsCorrectionCount = 0;
    let needsSourceCount = 0;
    let duplicateCount = 0;
    let incompleteCount = 0;

    for (const item of items) {
      const audit = auditRecords.get(item.id);
      const art = generatedArticles.get(item.id);
      const isPersisted = Boolean(art || persistedIds?.has(item.id));
      const status = audit?.status ?? art?.verificationStatus ?? 'NOT_CHECKED';
      if (status === 'VERIFIED') verifiedCount++;
      else if (status === 'NEEDS_CORRECTION' || status === 'IMAGE_MISMATCH' || status === 'BROKEN_LINK') {
        needsCorrectionCount++;
      } else if (status === 'NEEDS_SOURCE' || status === 'IMAGE_MISSING') {
        needsSourceCount++;
      } else if (status === 'DUPLICATE') {
        duplicateCount++;
      } else if (!isPersisted || status === 'INCOMPLETE') {
        incompleteCount++;
      }
    }

    return {
      id: cc.id,
      name: cc.name,
      normalizedName: cc.name.trim(),
      domain: cc.domain,
      description: cc.description,
      aliases: cc.aliases,
      overlappingCategoryIds: cc.parentCategoryId ? [cc.parentCategoryId] : [],
      articleCount: items.length,
      verifiedCount,
      needsCorrectionCount,
      needsSourceCount,
      duplicateCount,
      incompleteCount,
      isWikiAtlas: false,
    };
  });

  return [...baseCats, ...extraCats];
}

export function computeCatalogTotalsSummary(): {
  staticCategories: number;
  staticArticles: number;
  taxonomyCanonicalGroups: number;
  overlapPairsCount: number;
} {
  return {
    staticCategories: CATEGORIES.length,
    staticArticles: ARTICLE_CATALOG.length,
    taxonomyCanonicalGroups: CANONICAL_NORMALIZED_TAXONOMY.length,
    overlapPairsCount: CATEGORY_OVERLAPS.length,
  };
}
