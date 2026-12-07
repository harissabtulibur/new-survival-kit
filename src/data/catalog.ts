import { CATEGORIES, PHOTO_ASSET_INFO, resolveVerifiedPhotoForArticle } from './categories';
import { CATALOG_Q1, RawCatalogTuple } from './catalogQ1';
import { CATALOG_Q2 } from './catalogQ2';
import { CATALOG_Q3 } from './catalogQ3';
import { CATALOG_Q4 } from './catalogQ4';
import { CATALOG_Q5 } from './catalogQ5';
import { CATALOG_Q6 } from './catalogQ6';
import { CATALOG_Q6B } from './catalogQ6b';
import { CATALOG_Q7A } from './catalogQ7a';
import { CATALOG_Q7B } from './catalogQ7b';
import { CATALOG_Q8A } from './catalogQ8a';
import { CATALOG_Q8B } from './catalogQ8b';
import { CATALOG_Q9A } from './catalogQ9a';
import { CATALOG_Q9B } from './catalogQ9b';
import { CATALOG_Q10A } from './catalogQ10a';
import { CATALOG_Q10B } from './catalogQ10b';
import { CATALOG_FLORA } from './catalogFlora';
import { CATALOG_FAUNA } from './catalogFauna';
import { CATALOG_FLORA_2 } from './catalogFlora2';
import { CATALOG_FAUNA_2 } from './catalogFauna2';
import { CATALOG_WIKI_FLORA, WIKI_FLORA_META } from './catalogWikiFlora';
import { CATALOG_WIKI_FAUNA, WIKI_FAUNA_META } from './catalogWikiFauna';
import { CATALOG_UNIVERSAL, UNIVERSAL_ITEM_EXTRAS } from './catalogUniversal';
import { CATALOG_EXPANDED_FAUNA, EXPANDED_FAUNA_EXTRAS } from './catalogExpandedFauna';
import { CATALOG_EXPANDED_FLORA, EXPANDED_FLORA_EXTRAS } from './catalogExpandedFlora';
import { CATALOG_EXPANDED_UNIVERSAL, EXPANDED_UNIVERSAL_EXTRAS } from './catalogExpandedUniversal';
import { ENCYCLOPEDIA_EXTRAS, ENCYCLOPEDIA_TUPLES } from './encyclopedia';
import { ArticleCatalogItem, ImageMetadataRecord, WikiSpeciesMeta } from '../types/survival';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80);
}

/**
 * Normalisasi penempatan artikel lama ke kategori baru (tetap mempertahankan ID & judul asli):
 * - Rusa (#342 -> #344) bergabung dalam Mamalia Kaki Empat Herbivora 001 (<= 60)
 * - Marsupial (#344 -> #413), Karnivora Kecil (#344 -> #414), Celeng/Trenggiling (#344 -> #415), Kelinci (#344 -> #412)
 * - Seduhan herbal non-kopi/teh/kakao (#326 -> #422) agar #326 fokus Perkebunan Kopi, Teh, Kakao 001 (<= 60)
 */
const CATEGORY_REASSIGNMENTS: Record<string, number> = {
  // Rusa dari #342 ke #344 (Mamalia Kaki Empat Herbivora 001)
  '11497': 344,
  '11498': 344,
  '11499': 344,
  '11500': 344,
  '11501': 344,
  '11502': 344,
  // Celeng & Trenggiling dari #344 ke #415 (Omnivora & Bersisik 001)
  '11597': 415,
  '11598': 415,
  '11599': 415,
  '11600': 415,
  '11601': 415,
  '11602': 415,
  // Kelinci & Terwelu dari #344 ke #412 (Herbivora 003)
  '11603': 412,
  '11604': 412,
  '11605': 412,
  '11606': 412,
  // Marsupial & Berkantung dari #344 ke #413
  '11607': 413,
  '11608': 413,
  '11609': 413,
  '11610': 413,
  '11611': 413,
  '11612': 413,
  '11613': 413,
  '11614': 413,
  '11615': 413,
  '11616': 413,
  '11621': 413,
  '11622': 413,
  '11623': 413,
  '11624': 413,
  '11625': 413,
  '11626': 413,
  '11627': 413,
  '11628': 413,
  '11631': 413,
  '11632': 413,
  '11633': 413,
  '11634': 413,
  '11639': 413,
  '11640': 413,
  // Kucing Bakau & Kucing Kuow dari #344 ke #414 (Karnivora Kecil 002)
  '11635': 414,
  '11636': 414,
  '11637': 414,
  '11638': 414,
  // Minuman herbal non-kopi/teh/kakao dari #326 ke #422
  '10513': 422,
  '10514': 422,
  '10517': 422,
  '10518': 422,
  '10519': 422,
  '10520': 422,
  '10521': 422,
  '10522': 422,
  '10523': 422,
  '10524': 422,
  '10525': 422,
  '10526': 422,
  '10527': 422,
  '10528': 422,
  '10529': 422,
  '10530': 422,
  '10531': 422,
  '10532': 422,
  '10533': 422,
  '10534': 422,
  '10535': 422,
  '10536': 422,
  '10539': 422,
  '10540': 422,
  '10541': 422,
  '10542': 422,
  '10543': 422,
  '10544': 422,
  '10545': 422,
  '10546': 422,
  '10547': 422,
  '10548': 422,
  '10549': 422,
  '10550': 422,
  '10551': 422,
  '10552': 422,
  '10553': 422,
  '10554': 422,
  '10555': 422,
  '10556': 422,
  '10557': 422,
  '10558': 422,
  '10559': 422,
  '10560': 422,
};

const RAW_ALL: RawCatalogTuple[] = [
  ...CATALOG_Q1,
  ...CATALOG_Q2,
  ...CATALOG_Q3,
  ...CATALOG_Q4,
  ...CATALOG_Q5,
  ...CATALOG_Q6,
  ...CATALOG_Q6B,
  ...CATALOG_Q7A,
  ...CATALOG_Q7B,
  ...CATALOG_Q8A,
  ...CATALOG_Q8B,
  ...CATALOG_Q9A,
  ...CATALOG_Q9B,
  ...CATALOG_Q10A,
  ...CATALOG_Q10B,
  ...CATALOG_FLORA,
  ...CATALOG_FAUNA,
  ...CATALOG_FLORA_2,
  ...CATALOG_FAUNA_2,
  ...CATALOG_WIKI_FLORA,
  ...CATALOG_WIKI_FAUNA,
  ...CATALOG_UNIVERSAL,
  ...CATALOG_EXPANDED_FAUNA,
  ...CATALOG_EXPANDED_FLORA,
  ...CATALOG_EXPANDED_UNIVERSAL,
  ...ENCYCLOPEDIA_TUPLES,
];

const ALL_ITEM_EXTRAS = new Map<
  string,
  {
    dataYear?: string;
    articleKind?: 'general' | 'specific' | 'list' | 'history' | 'location' | 'humanities';
    parentArticleId?: string;
    wikiMeta?: WikiSpeciesMeta;
    conceptDefinition?: string;
    domainFacts?: { label: string; value: string }[];
  }
>([
  ...UNIVERSAL_ITEM_EXTRAS.entries(),
  ...EXPANDED_FAUNA_EXTRAS.entries(),
  ...EXPANDED_FLORA_EXTRAS.entries(),
  ...EXPANDED_UNIVERSAL_EXTRAS.entries(),
  ...ENCYCLOPEDIA_EXTRAS.entries(),
]);

const WIKI_META_BY_ID = new Map<string, WikiSpeciesMeta>([
  ...WIKI_FLORA_META.entries(),
  ...WIKI_FAUNA_META.entries(),
  ...Array.from(ALL_ITEM_EXTRAS.entries())
    .filter(([, ex]) => Boolean(ex.wikiMeta))
    .map(([id, ex]) => [id, ex.wikiMeta!] as [string, WikiSpeciesMeta]),
]);

const categoryMap = new Map(CATEGORIES.map((c) => [c.id, c]));

export const ARTICLE_CATALOG: ArticleCatalogItem[] = RAW_ALL.map(
  ([id, origCategoryId, title, summary, difficulty, riskLevel, keywords]) => {
    const categoryId = CATEGORY_REASSIGNMENTS[id] ?? origCategoryId;
    const cat = categoryMap.get(categoryId)!;
    const numericId = parseInt(id, 10);
    const hasSvg = cat.localImage.endsWith('.svg');
    const isJpgCat = cat.localImage.endsWith('.jpg');
    const wikiMeta = WIKI_META_BY_ID.get(id);

    // Strict visual verification: ONLY assign a photo if its actual visual subject depicts this object.
    // Never force mismatched species/topic photos (e.g. heron on Komodo).
    const verifiedPhoto = resolveVerifiedPhotoForArticle(cat, title, wikiMeta?.commonName);
    const fallbackJpg = isJpgCat && PHOTO_ASSET_INFO[cat.localImage] && !cat.isWikiAtlas
      ? verifiedPhoto
      : null;
    const photoInfo = verifiedPhoto ?? fallbackJpg;

    const imageRecord: ImageMetadataRecord = photoInfo
      ? {
          imageId: `img-${id}`,
          articleId: id,
          filename: photoInfo.filename,
          objectDepicted: photoInfo.objectDepicted,
          caption: `${title} — ${photoInfo.objectDepicted}`,
          sourceName: photoInfo.source,
          sourcePageUrl: photoInfo.path,
          sourceFileUrl: photoInfo.path,
          creator: photoInfo.creator,
          license: photoInfo.license,
          accessedAt: '2026-12-07',
          imageType: photoInfo.imageType,
          verificationStatus: 'VERIFIED',
          usageNote: photoInfo.usageNote,
          aiPrompt: photoInfo.aiPrompt,
        }
      : {
          imageId: `img-${id}-missing`,
          articleId: id,
          filename: hasSvg ? cat.localImage.split('/').pop() ?? '' : '',
          objectDepicted: wikiMeta
            ? `${wikiMeta.commonName} (${wikiMeta.latinName})`
            : title,
          caption: hasSvg
            ? `Diagram kategori ${cat.name} (foto dokumentasi objek spesifik belum tersedia)`
            : 'Foto dokumentasi objek belum tersedia',
          sourceName: hasSvg ? cat.imageSource : 'Belum Ada Sumber Foto Terverifikasi',
          sourcePageUrl: '',
          sourceFileUrl: hasSvg ? cat.localImage : '',
          creator: hasSvg ? 'Tim Diagram Teknis OSI' : '-',
          license: hasSvg ? cat.imageLicense : '-',
          accessedAt: '2026-12-07',
          imageType: hasSvg ? 'DIAGRAM' : 'UNKNOWN',
          verificationStatus: 'IMAGE_MISSING',
          usageNote:
            'Foto asli objek spesifik belum tersedia; membutuhkan foto terverifikasi (Wikimedia Commons / GBIF / iNaturalist / arsip resmi). Jangan diganti gambar acak.',
        };

    const itemExtra = ALL_ITEM_EXTRAS.get(id);

    return {
      id,
      numericId,
      categoryId,
      categoryName: cat.name,
      categorySlug: cat.slug,
      title,
      slug: `${id}-${slugify(title)}`,
      summary,
      difficulty,
      riskLevel,
      keywords,
      batchNumber: categoryId,
      diagramType: cat.diagramType,
      localImage: cat.localImage,
      svgImage: hasSvg ? cat.localImage : undefined,
      photoImage: photoInfo?.path,
      photoOrigin: photoInfo?.origin,
      photoSource: photoInfo?.source,
      imageRecord,
      wikiMeta,
      dataYear: itemExtra?.dataYear,
      articleKind: itemExtra?.articleKind,
      parentArticleId: itemExtra?.parentArticleId,
      conceptDefinition: itemExtra?.conceptDefinition,
      domainFacts: itemExtra?.domainFacts,
    };
  }
);

export const ARTICLE_BY_ID = new Map(ARTICLE_CATALOG.map((item) => [item.id, item]));

export interface CategoryStats {
  categoryId: number;
  count: number;
  startId: string;
  endId: string;
  items: ArticleCatalogItem[];
}

export const CATEGORY_STATS = new Map<number, CategoryStats>();
for (const item of ARTICLE_CATALOG) {
  let entry = CATEGORY_STATS.get(item.categoryId);
  if (!entry) {
    entry = {
      categoryId: item.categoryId,
      count: 0,
      startId: item.id,
      endId: item.id,
      items: [],
    };
    CATEGORY_STATS.set(item.categoryId, entry);
  }
  entry.count += 1;
  entry.endId = item.id;
  entry.items.push(item);
}

export const FEATURED_ARTICLE_IDS = [
  '0001',
  '0002',
  '0031',
  '0331',
  '0511',
  '0812',
  '1471',
  '1801',
  '2101',
  '2821',
  '3062',
  '3571',
  '3631',
  '4801',
  '6001',
  '6301',
  '7501',
];

export const POPULAR_ARTICLE_IDS = [
  '0002',
  '0032',
  '0332',
  '0512',
  '2791',
  '3271',
  '6001',
  '7501',
];

export const RECOMMENDED_ARTICLE_IDS = [
  '0034',
  '0062',
  '0241',
  '1501',
  '2431',
  '3421',
];

