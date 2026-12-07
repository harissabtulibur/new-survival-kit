import { DifficultyLevel, RiskLevel, WikiSpeciesMeta } from '../../types/survival';
import { RawCatalogTuple } from '../catalogQ1';

export interface EncyclopediaItemExtra {
  dataYear?: string;
  articleKind?: 'general' | 'specific' | 'list' | 'history' | 'location' | 'humanities';
  parentArticleId?: string;
  wikiMeta?: WikiSpeciesMeta;
  domainFacts?: { label: string; value: string }[];
  conceptDefinition?: string;
}

export interface CompactEntryInput {
  categoryId: number;
  title: string;
  summary: string;
  difficulty?: DifficultyLevel;
  riskLevel?: RiskLevel;
  keywords?: string[];
  dataYear?: string;
  articleKind?: 'general' | 'specific' | 'list' | 'history' | 'location' | 'humanities';
  parentArticleId?: string;
  wikiMeta?: WikiSpeciesMeta;
  domainFacts?: { label: string; value: string }[];
  conceptDefinition?: string;
}

export type EncyclopediaTuple = CompactEntryInput;

export class SequentialIdAllocator {
  private current: number;
  constructor(startAt: number) {
    this.current = startAt;
  }
  nextId(): string {
    const id = String(this.current).padStart(4, '0');
    this.current += 1;
    return id;
  }
  peekNext(): number {
    return this.current;
  }
}

export interface BuiltEncyclopediaBatch {
  tuples: RawCatalogTuple[];
  extras: Map<string, EncyclopediaItemExtra>;
  nextId: number;
}

export function buildBatch(
  entries: CompactEntryInput[],
  startId: number
): BuiltEncyclopediaBatch {
  const allocator = new SequentialIdAllocator(startId);
  const tuples: RawCatalogTuple[] = [];
  const extras = new Map<string, EncyclopediaItemExtra>();

  for (const e of entries) {
    const id = allocator.nextId();
    const kws = e.keywords && e.keywords.length > 0
      ? e.keywords
      : e.title
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, ' ')
          .split(/\s+/)
          .filter((w) => w.length >= 3)
          .slice(0, 6);
    tuples.push([
      id,
      e.categoryId,
      e.title,
      e.summary,
      e.difficulty || 'Pemula',
      e.riskLevel || 'Rendah',
      kws,
    ]);
    extras.set(id, {
      dataYear: e.dataYear || '2026',
      articleKind: e.articleKind || (e.wikiMeta ? 'specific' : 'general'),
      parentArticleId: e.parentArticleId,
      wikiMeta: e.wikiMeta,
      domainFacts: e.domainFacts,
      conceptDefinition: e.conceptDefinition,
    });
  }

  return { tuples, extras, nextId: allocator.peekNext() };
}

export type ElementTuple = [
  z: number,
  symbol: string,
  nameId: string,
  mass: string,
  groupLabel: string,
  period: number,
  block: string,
  categoryChem: string,
  stateSTP: string,
  electronConfig: string,
  discoverer: string,
  uses: string
];

export function makeElementEntry(
  catId: number,
  el: ElementTuple,
  parentArticleId = '13313'
): CompactEntryInput {
  const [z, sym, name, mass, grp, period, block, catChem, stp, ecfg, disc, uses] = el;
  const risk: RiskLevel =
    z >= 84 || [4, 33, 48, 80, 81, 82].includes(z)
      ? 'Tinggi'
      : [3, 9, 11, 15, 17, 19, 35, 37, 53, 55].includes(z)
      ? 'Sedang'
      : 'Rendah';

  return {
    categoryId: catId,
    title: `${name} (${sym})`,
    summary: `${name} (${sym}) adalah unsur kimia dengan nomor atom ${z} pada golongan ${grp} periode ${period} blok-${block} yang termasuk kelompok ${catChem}. Pada suhu dan tekanan standar berwujud ${stp.toLowerCase()} dengan massa atom relatif ${mass}.`,
    difficulty: z > 92 ? 'Menengah' : 'Pemula',
    riskLevel: risk,
    keywords: [name.toLowerCase(), sym.toLowerCase(), 'unsur kimia', 'tabel periodik', catChem.toLowerCase()],
    dataYear: '2026',
    articleKind: 'specific',
    parentArticleId,
    conceptDefinition: `${name} (lambang kimia ${sym}) adalah unsur kimia bernomor atom ${z} dalam Tabel Periodik Unsur, memiliki ${z} proton di dalam inti atomnya, massa atom relatif ${mass} u, konfigurasi elektron ${ecfg}, dan diklasifikasikan sebagai ${catChem}.`,
    domainFacts: [
      { label: 'Nomor Atom (Z)', value: String(z) },
      { label: 'Simbol Kimia', value: sym },
      { label: 'Massa Atom Relatif', value: `${mass} u` },
      { label: 'Kelompok Unsur', value: catChem },
      { label: 'Golongan / Periode / Blok', value: `${grp} · Periode ${period} · Blok ${block}` },
      { label: 'Wujud pada Suhu Ruang (STP)', value: stp },
      { label: 'Konfigurasi Elektron', value: ecfg },
      { label: 'Penemuan / Sejarah', value: disc },
      { label: 'Kegunaan Utama', value: uses },
    ],
  };
}

export type CountryTuple = [
  nameId: string,
  capital: string,
  continent: string,
  subregion: string,
  language: string,
  currency: string,
  geoFeature: string
];

export function makeCountryEntry(
  catId: number,
  c: CountryTuple,
  parentArticleId?: string
): CompactEntryInput {
  const [name, capital, continent, subregion, lang, currency, geo] = c;
  return {
    categoryId: catId,
    title: name,
    summary: `${name} adalah negara berdaulat di kawasan ${subregion}, ${continent}, dengan ibu kota resmi di ${capital}. Menggunakan bahasa resmi ${lang} dan mata uang ${currency}, dengan bentang alam utama berupa ${geo}.`,
    difficulty: 'Pemula',
    riskLevel: 'Rendah',
    keywords: [name.toLowerCase(), capital.toLowerCase(), continent.toLowerCase(), 'negara', 'geografi dunia'],
    dataYear: '2026',
    articleKind: parentArticleId ? 'specific' : 'location',
    parentArticleId,
    conceptDefinition: `${name} adalah negara berdaulat yang terletak di wilayah ${subregion} (${continent}) dengan pusat pemerintahan nasional di ${capital}.`,
    domainFacts: [
      { label: 'Nama Negara', value: name },
      { label: 'Ibu Kota Resmi', value: capital },
      { label: 'Benua & Kawasan', value: `${continent} — ${subregion}` },
      { label: 'Bahasa Resmi / Utama', value: lang },
      { label: 'Mata Uang Resmi', value: currency },
      { label: 'Ciri Geografis Utama', value: geo },
    ],
  };
}

export type ProvinceTuple = [
  name: string,
  capital: string,
  island: string,
  timezone: 'WIB' | 'WITA' | 'WIT',
  geoAndLandmark: string,
  notes: string
];

export function makeProvinceEntry(
  catId: number,
  p: ProvinceTuple,
  parentArticleId?: string
): CompactEntryInput {
  const [name, capital, island, tz, geo, notes] = p;
  return {
    categoryId: catId,
    title: name,
    summary: `${name} adalah salah satu provinsi di Indonesia yang terletak di kawasan ${island} dengan ibu kota di ${capital} (${tz}). Dikenal dengan ${geo}; ${notes}.`,
    difficulty: 'Pemula',
    riskLevel: 'Rendah',
    keywords: [name.toLowerCase(), capital.toLowerCase(), island.toLowerCase(), 'provinsi indonesia'],
    dataYear: '2026',
    articleKind: parentArticleId ? 'specific' : 'location',
    parentArticleId,
    conceptDefinition: `${name} adalah daerah otonom tingkat provinsi di Negara Kesatuan Republik Indonesia yang berkedudukan di ${island} dengan pusat pemerintahan di ${capital}.`,
    domainFacts: [
      { label: 'Provinsi', value: name },
      { label: 'Ibu Kota Provinsi', value: capital },
      { label: 'Wilayah Pulau / Kepulauan', value: island },
      { label: 'Zona Waktu', value: tz },
      { label: 'Bentang Alam & Ikon Utama', value: geo },
      { label: 'Karakteristik Wilayah', value: notes },
    ],
  };
}

export type SpeciesTuple = [
  commonName: string,
  latinName: string,
  kingdom: 'Animalia' | 'Plantae' | 'Fungi' | 'Protista' | 'Bacteria',
  phylum: string,
  className: string,
  order: string,
  family: string,
  genus: string,
  habitat: string,
  distribution: string,
  status: string,
  traits: string,
  role: string,
  riskLevel?: RiskLevel
];

export function makeSpeciesEntry(
  catId: number,
  sp: SpeciesTuple,
  parentArticleId?: string,
  articleKind: 'general' | 'specific' = 'specific'
): CompactEntryInput {
  const [
    commonName,
    latinName,
    kingdom,
    phylum,
    className,
    order,
    family,
    genus,
    habitat,
    distribution,
    status,
    traits,
    role,
    riskLevel,
  ] = sp;
  const title = latinName && !commonName.includes(latinName) ? `${commonName} (${latinName})` : commonName;
  return {
    categoryId: catId,
    title,
    summary: `${commonName} (${latinName}) adalah spesies dari famili ${family} (ordo ${order}) yang menghuni ${habitat.toLowerCase()} di wilayah ${distribution}. Dicirikan oleh ${traits.toLowerCase()} dan berstatus konservasi ${status}.`,
    difficulty: 'Pemula',
    riskLevel: riskLevel || 'Rendah',
    keywords: [commonName.toLowerCase(), latinName.toLowerCase(), family.toLowerCase(), order.toLowerCase()],
    dataYear: '2026',
    articleKind,
    parentArticleId,
    conceptDefinition: `${commonName} (${latinName}) adalah anggota kerajaan ${kingdom} dalam famili ${family} dan ordo ${order} yang hidup di ${habitat.toLowerCase()} serta tersebar di ${distribution}.`,
    wikiMeta: {
      commonName,
      latinName,
      kingdom,
      divisionOrPhylum: phylum,
      className,
      order,
      family,
      genus,
      habitat,
      distribution,
      conservationStatus: status,
      identifyingTraits: traits,
      ecologyAndRole: role,
    },
    domainFacts: [
      { label: 'Nama Ilmiah', value: latinName },
      { label: 'Taksonomi (Ordo / Famili)', value: `${order} / ${family}` },
      { label: 'Habitat Alami', value: habitat },
      { label: 'Sebaran Geografis', value: distribution },
      { label: 'Status Konservasi', value: status },
      { label: 'Ciri Morfologi Utama', value: traits },
    ],
  };
}

export type ConceptTuple = [
  title: string,
  definition: string,
  domain: string,
  keyDetail: string,
  figureOrOrigin: string,
  application: string,
  riskLevel?: RiskLevel,
  difficulty?: DifficultyLevel
];

export function makeConceptEntry(
  catId: number,
  c: ConceptTuple,
  parentArticleId?: string,
  articleKind: 'general' | 'specific' | 'history' | 'location' | 'humanities' = 'general'
): CompactEntryInput {
  const [title, definition, domain, keyDetail, origin, application, risk, diff] = c;
  return {
    categoryId: catId,
    title,
    summary: `${definition} Dalam kajian ${domain}, aspek kuncinya meliputi ${keyDetail.toLowerCase()}.`,
    difficulty: diff || 'Pemula',
    riskLevel: risk || 'Rendah',
    keywords: [title.toLowerCase(), domain.toLowerCase()],
    dataYear: '2026',
    articleKind,
    parentArticleId,
    conceptDefinition: definition,
    domainFacts: [
      { label: 'Bidang Pengetahuan', value: domain },
      { label: 'Definisi Inti', value: definition },
      { label: 'Komponen / Karakteristik Utama', value: keyDetail },
      { label: 'Konteks Sejarah / Sumber', value: origin },
      { label: 'Peran & Penerapan Nyata', value: application },
    ],
  };
}
