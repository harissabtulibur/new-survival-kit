import {
  CANONICAL_NORMALIZED_TAXONOMY,
  findSimilarCategory,
} from '../data/categoryNormalizer';
import { CATEGORY_STATS } from '../data/catalog';
import {
  ArticleAuditRecord,
  ArticleCatalogItem,
  ArticleRevision,
  ArticleSectionContent,
  BatchCheckpoint,
  CustomCategoryRecord,
  StoredImageAsset,
  VerificationTestResult,
} from '../types/survival';
import { compileArticleContent, validateArticleContent } from './articleEngine';
import { getArticleByIdAny, getCombinedCatalog, getCombinedCategories } from './catalogRegistry';
import {
  buildVisibleSectionIds,
  classifyArticleKnowledge,
  generateFullCategoryInventoryReport,
} from './classificationAudit';
import {
  buildArticleImageSearchKeyword,
  buildRelevantImageFilename,
  computeTextSha256,
  downloadAndCompressImageUrl,
} from './imageService';
import { searchArticles } from './searchEngine';
import {
  buildFullBackupBundle,
  validateDatabaseBackupBundle,
} from './storage';
import { findWikiSegments, verifyCuratedSurvivalLinks } from './wikiLinker';

export interface VerificationSuiteContext {
  generatedArticles: Map<string, ArticleSectionContent>;
  checkpoint: BatchCheckpoint;
  customCatalog: ArticleCatalogItem[];
  customCategories: CustomCategoryRecord[];
  revisions: ArticleRevision[];
  auditRecords: Map<string, ArticleAuditRecord>;
  storedImages: StoredImageAsset[];
}

export async function runAutomatedVerificationSuite(
  ctx: VerificationSuiteContext
): Promise<VerificationTestResult[]> {
  const results: VerificationTestResult[] = [];
  const now = () => new Date().toISOString();

  // 1. Taxonomy & No Artificial A-F / 1-40 Folders
  {
    const t0 = performance.now();
    const invalidGroups = CANONICAL_NORMALIZED_TAXONOMY.filter(
      (entry) =>
        /^[A-F]\./i.test(entry.canonicalName) ||
        /^\d+\./.test(entry.canonicalName) ||
        /^[A-F]$/i.test(entry.domain)
    );
    results.push({
      id: 'tax-no-group-folders',
      group: 'Kategori',
      name: 'Taksonomi 40 Bidang Bebas Kategori Kelompok Buatan (A–F / 1–40)',
      status:
        CANONICAL_NORMALIZED_TAXONOMY.length >= 40 && invalidGroups.length === 0
          ? 'PASS'
          : 'FAIL',
      detail: `${CANONICAL_NORMALIZED_TAXONOMY.length} entri bidang pengetahuan terpetakan dengan ${invalidGroups.length} pelanggaran nama kelompok.`,
      durationMs: Math.round(performance.now() - t0),
      ranAt: now(),
    });
  }

  // 2. Category Similarity / Synonym Detection
  {
    const t0 = performance.now();
    const dupMatch = findSimilarCategory('Gunung Berapi Nusantara', ctx.customCategories);
    const uniqueMatch = findSimilarCategory(
      'Astronomi Radio Kuantum Eksperimental Z9',
      ctx.customCategories
    );
    results.push({
      id: 'cat-similarity-guard',
      group: 'Kategori',
      name: 'Deteksi Sinonim & Pencegahan Kategori Duplikat',
      status: dupMatch !== null && uniqueMatch === null ? 'PASS' : 'FAIL',
      detail: dupMatch
        ? `Berhasil mendeteksi kemiripan "${dupMatch.name}" (${dupMatch.matchType}) dan meloloskan kategori unik.`
        : 'Gagal mendeteksi kategori sinonim/duplikat.',
      durationMs: Math.round(performance.now() - t0),
      ranAt: now(),
    });
  }

  // 2b. Max 60 Articles Per Category Limit (001, 002, 003 Split Guard)
  {
    const t0 = performance.now();
    const overLimit = Array.from(CATEGORY_STATS.values()).filter((s) => s.count > 60);
    const maxCount = Array.from(CATEGORY_STATS.values()).reduce(
      (mx, s) => (s.count > mx ? s.count : mx),
      0
    );
    results.push({
      id: 'cat-max-60-limit',
      group: 'Kategori',
      name: 'Batas Maksimal 60 Artikel per Kategori (Seri 001/002/003)',
      status: overLimit.length === 0 ? 'PASS' : 'FAIL',
      detail:
        overLimit.length === 0
          ? `Seluruh ${CATEGORY_STATS.size} kategori mematuhi batas <= 60 artikel (maksimum terisi: ${maxCount} artikel).`
          : `${overLimit.length} kategori melebihi batas 60 artikel: ${overLimit.map((o) => `#${o.categoryId} (${o.count})`).join(', ')}.`,
      durationMs: Math.round(performance.now() - t0),
      ranAt: now(),
    });
  }

  // 3. Curated Hyperlinks Integrity
  {
    const t0 = performance.now();
    const linkAudit = verifyCuratedSurvivalLinks();
    const totalLinks = linkAudit.length;
    const brokenLinks = linkAudit.filter((l) => !l.valid);
    const validLinks = totalLinks - brokenLinks.length;
    results.push({
      id: 'links-integrity',
      group: 'Artikel',
      name: 'Integritas Tautan Internal Terkurasi',
      status: brokenLinks.length === 0 && totalLinks > 0 ? 'PASS' : 'FAIL',
      detail: `${validLinks}/${totalLinks} tautan kurasi menunjuk target ID artikel yang sah (${brokenLinks.length} rusak).`,
      durationMs: Math.round(performance.now() - t0),
      ranAt: now(),
    });
  }

  // 4. Offline Search & Fuzzy Typo Search
  {
    const t0 = performance.now();
    const exactRes = searchArticles({
      query: 'komodo',
      generatedMap: ctx.generatedArticles,
      fuzzyEnabled: true,
      limit: 10,
    });
    const fuzzyRes = searchArticles({
      query: 'komdo',
      generatedMap: ctx.generatedArticles,
      fuzzyEnabled: true,
      limit: 10,
    });
    results.push({
      id: 'search-offline-fuzzy',
      group: 'Artikel',
      name: 'Pencarian Offline & Toleransi Salah Ketik (Fuzzy Search)',
      status: exactRes.length > 0 && fuzzyRes.length > 0 ? 'PASS' : 'FAIL',
      detail: `Kueri tepat "komodo": ${exactRes.length} hasil; Kueri typo "komdo": ${fuzzyRes.length} hasil (total katalog ${getCombinedCatalog().length}).`,
      durationMs: Math.round(performance.now() - t0),
      ranAt: now(),
    });
  }

  // 5. Article Compiler & Structure Validator
  {
    const t0 = performance.now();
    const sample = getArticleByIdAny('0001') ?? getCombinedCatalog()[0];
    const compiled = sample ? compileArticleContent(sample, 'offline-engine') : null;
    const validation = compiled ? validateArticleContent(compiled) : null;
    results.push({
      id: 'article-compile-validate',
      group: 'Artikel',
      name: 'Kompilator HTML Offline & Validator Struktur Artikel',
      status: validation?.isValid ? 'PASS' : 'FAIL',
      detail: validation
        ? `Artikel #${sample.id} valid=${validation.isValid}, ukuran ${(compiled!.byteSize / 1024).toFixed(1)} KB, isu: ${validation.issues.length}.`
        : 'Artikel sampel tidak ditemukan.',
      durationMs: Math.round(performance.now() - t0),
      ranAt: now(),
    });
  }

  // 6. SHA-256 Image Deduplication Hash Determinism
  {
    const t0 = performance.now();
    const h1 = await computeTextSha256('data:image/webp;base64,OSI_TEST_SAMPLE_123');
    const h2 = await computeTextSha256('data:image/webp;base64,OSI_TEST_SAMPLE_123');
    const h3 = await computeTextSha256('data:image/webp;base64,OSI_TEST_SAMPLE_999');
    results.push({
      id: 'image-sha256-dedup',
      group: 'Gambar',
      name: 'Hash SHA-256 & Deteksi Deduplikasi Aset Gambar',
      status: h1 === h2 && h1 !== h3 && h1.length >= 16 ? 'PASS' : 'FAIL',
      detail: `Hash deterministik (${h1.slice(0, 12)}...), tersimpan ${ctx.storedImages.length} aset gambar terdeduplikasi di penyimpanan lokal.`,
      durationMs: Math.round(performance.now() - t0),
      ranAt: now(),
    });
  }

  // 7. Strict Offline Mode Network Guard
  {
    const t0 = performance.now();
    const blocked = await downloadAndCompressImageUrl('https://example.com/photo.jpg', 'offline');
    results.push({
      id: 'offline-mode-guard',
      group: 'Online/Offline',
      name: 'Pemblokiran Ketat Permintaan Internet saat Mode OFFLINE',
      status: !blocked.ok && blocked.reason.includes('Offline') ? 'PASS' : 'FAIL',
      detail: !blocked.ok
        ? `Permintaan URL eksternal ditolak bersih: "${blocked.reason}"`
        : 'Mode Offline gagal memblokir URL eksternal.',
      durationMs: Math.round(performance.now() - t0),
      ranAt: now(),
    });
  }

  // 8. Backup Bundle Validation (Reject Corrupt + Accept Valid)
  {
    const t0 = performance.now();
    const corruptCheck = validateDatabaseBackupBundle({ broken: true });
    const bundle = buildFullBackupBundle({
      articles: ctx.generatedArticles,
      checkpoint: ctx.checkpoint,
      customCatalog: ctx.customCatalog,
      customCategories: ctx.customCategories,
      revisions: ctx.revisions,
      auditRecords: ctx.auditRecords,
      storedImages: ctx.storedImages,
    });
    const validCheck = validateDatabaseBackupBundle(bundle);
    results.push({
      id: 'backup-validation',
      group: 'Database',
      name: 'Validasi Bundel Cadangan & Pemulihan Database (Schema v3)',
      status: !corruptCheck.valid && validCheck.valid ? 'PASS' : 'FAIL',
      detail: `Payload rusak ditolak ("${corruptCheck.reason}"); Bundel valid diterima (${validCheck.stats?.articlesCount ?? 0} artikel, schema v${validCheck.stats?.schemaVersion}).`,
      durationMs: Math.round(performance.now() - t0),
      ranAt: now(),
    });
  }

  // 8b. Relevant Automatic Image Naming & Low-RAM Compilation Benchmark
  {
    const t0 = performance.now();
    const fn1 = buildRelevantImageFilename('0032', 'Saringan Air Biosand');
    const fn2 = buildRelevantImageFilename('9102', 'Komodo', 'Varanus komodoensis');
    const sample = getArticleByIdAny('0001') ?? getCombinedCatalog()[0];
    const lightCompiled = sample
      ? compileArticleContent(sample, 'offline-engine', { skipHtmlBody: true })
      : null;
    const elapsedMs = Math.round(performance.now() - t0);
    const validNames =
      fn1 === '0032-saringan-air-biosand.webp' &&
      fn2 === '9102-komodo-varanus-komodoensis.webp';
    results.push({
      id: 'auto-image-filename-and-light-compile',
      group: 'Gambar',
      name: 'Penamaan Otomatis Foto Artikel & Kompilasi Ringan RAM 4GB',
      status:
        validNames && lightCompiled && !lightCompiled.htmlBody && lightCompiled.byteSize > 0
          ? 'PASS'
          : 'FAIL',
      detail: `Nama relevan: "${fn1}" & "${fn2}" · Estimasi ${lightCompiled?.byteSize ?? 0} B tanpa duplikasi htmlBody (${elapsedMs} ms).`,
      durationMs: elapsedMs,
      ranAt: now(),
    });
  }

  // 8c. Complete Category Inventory Audit (Cat 1-30 HOW TO + After 30 Full Dynamic Audit)
  {
    const t0 = performance.now();
    const cats = getCombinedCategories();
    const catItems = getCombinedCatalog();
    const report = generateFullCategoryInventoryReport(cats, catItems);
    const first30Ok =
      report.cat1To30Count === 30 &&
      report.categories.slice(0, 30).every((r) => r.categoryId === cats[r.categoryId - 1]?.id && r.isCat1To30HowToGroup);
    const totalSumMatches =
      report.countsByType.HOW_TO +
        report.countsByType.WHAT_IF +
        report.countsByType.WHAT_IS +
        report.countsByType.WHO_IS ===
      report.totalArticles;
    const elapsedMs = Math.round(performance.now() - t0);
    results.push({
      id: 'full-category-inventory-audit',
      group: 'Kategori',
      name: 'Inventarisasi Penuh Seluruh Kategori (K1–30 HOW TO & Setelah #30)',
      status: first30Ok && totalSumMatches && report.afterCat30Count > 0 ? 'PASS' : 'FAIL',
      detail: `${report.totalCategories} kategori (K1–30: ${report.cat1To30Count}, >30: ${report.afterCat30Count}), ${report.totalArticles.toLocaleString('id-ID')} artikel · HOW_TO=${report.countsByType.HOW_TO}, WHAT_IF=${report.countsByType.WHAT_IF}, WHAT_IS=${report.countsByType.WHAT_IS}, WHO_IS=${report.countsByType.WHO_IS}, pengecualian K1–30=${report.cat1To30WhatIfExceptions.length} (${elapsedMs} ms).`,
      durationMs: elapsedMs,
      ranAt: now(),
    });
  }

  // 8d. Flexible Article Format (HOW_TO / WHAT_IF / WHAT_IS / WHO_IS + Optional Sections 8 & 9)
  {
    const t0 = performance.now();
    const catalog = getCombinedCatalog();
    const catMap = new Map(getCombinedCategories().map((c) => [c.id, c]));
    const howToSample = getArticleByIdAny('0001') ?? catalog[0];
    const whatIfSample = catalog.find((it) => classifyArticleKnowledge(it, catMap.get(it.categoryId)).articleType === 'WHAT_IF');
    const foreignCountrySample = catalog.find((it) => {
      const cls = classifyArticleKnowledge(it, catMap.get(it.categoryId));
      return cls.articleType === 'WHAT_IS' && !cls.includeSafetySection && !cls.includeIndonesiaTips;
    });
    const whoIsSample = catalog.find((it) => classifyArticleKnowledge(it, catMap.get(it.categoryId)).articleType === 'WHO_IS');

    const cHowTo = howToSample ? compileArticleContent(howToSample, 'offline-engine') : null;
    const cWhatIf = whatIfSample ? compileArticleContent(whatIfSample, 'offline-engine') : null;
    const cCountry = foreignCountrySample ? compileArticleContent(foreignCountrySample, 'offline-engine') : null;
    const cWho = whoIsSample ? compileArticleContent(whoIsSample, 'offline-engine') : null;

    const clsCountry = foreignCountrySample
      ? classifyArticleKnowledge(foreignCountrySample, catMap.get(foreignCountrySample.categoryId))
      : null;
    const visCountry = clsCountry
      ? buildVisibleSectionIds(
          clsCountry.articleType,
          clsCountry.includeSafetySection,
          clsCountry.includeIndonesiaTips
        )
      : [];
    const countryHidesOptional =
      Boolean(cCountry) &&
      !visCountry.includes(2) &&
      !visCountry.includes(4) &&
      !visCountry.includes(8) &&
      !visCountry.includes(9) &&
      !cCountry!.htmlBody.includes('8. Risiko Keselamatan') &&
      !cCountry!.htmlBody.includes('9. Tips Kondisi Indonesia');

    const allValid = Boolean(
      cHowTo && validateArticleContent(cHowTo).isValid &&
      cWhatIf && validateArticleContent(cWhatIf).isValid &&
      cCountry && validateArticleContent(cCountry).isValid &&
      cWho && validateArticleContent(cWho).isValid &&
      countryHidesOptional
    );
    const elapsedMs = Math.round(performance.now() - t0);
    results.push({
      id: 'flexible-knowledge-sections',
      group: 'Artikel',
      name: 'Format Fleksibel HOW TO / WHAT IF / WHAT IS / WHO IS & Bagian Opsional 8–9',
      status: allValid ? 'PASS' : 'FAIL',
      detail: allValid
        ? `Ke-4 tipe pengetahuan tervalidasi; entri WHAT_IS non-risiko (#${foreignCountrySample?.id}) menyembunyikan S2/S4–6/S8/S9 sesuai relevansi (${elapsedMs} ms).`
        : 'Validasi format fleksibel gagal pada salah satu tipe sampel.',
      durationMs: elapsedMs,
      ranAt: now(),
    });
  }

  // 8e. PersistedIds Search & Pagination Offset Consistency
  {
    const t0 = performance.now();
    const fakePersisted = new Set(['0001', '0032']);
    const p1 = searchArticles({
      query: '',
      onlyGenerated: true,
      persistedIds: fakePersisted,
      limit: 1,
      offset: 0,
    });
    const p2 = searchArticles({
      query: '',
      onlyGenerated: true,
      persistedIds: fakePersisted,
      limit: 1,
      offset: 1,
    });
    const ok = p1.length === 1 && p2.length === 1 && p1[0].article.id !== p2[0].article.id;
    results.push({
      id: 'search-persisted-offset',
      group: 'Artikel',
      name: 'Pencarian Terpaginasi (Offset) dengan Indeks persistedIds Hemat RAM',
      status: ok ? 'PASS' : 'FAIL',
      detail: ok
        ? `Offset paginasi konsisten (#${p1[0].article.id} -> #${p2[0].article.id}).`
        : 'Paginasi offset atau persistedIds gagal.',
      durationMs: Math.round(performance.now() - t0),
      ranAt: now(),
    });
  }

  // 8f. Encyclopedic Depth (<4000 words), Glossary Auto-Linking & Pure Title Image Search Keyword
  {
    const t0 = performance.now();
    const imgKeyword = buildArticleImageSearchKeyword('Komodo (Artikel Induk · Reptil)');
    const einstein = getCombinedCatalog().find((a) => a.title.toLowerCase().includes('albert einstein'));
    const compiledWho = einstein ? compileArticleContent(einstein, 'offline-engine') : null;
    const whoWords = compiledWho
      ? compiledWho.basicExplanation.join(' ').split(/\s+/).filter(Boolean).length
      : 0;
    const wikiSegs = findWikiSegments('Proses Koagulasi, Torniket darurat, dan Awan Panas erupsi gunung.', undefined, 6);
    const linkedTerms = wikiSegs.filter((s) => s.type === 'link').map((s) => s.text.toLowerCase());
    const ok =
      imgKeyword === 'Komodo' &&
      Boolean(compiledWho) &&
      whoWords >= 120 &&
      whoWords <= 4000 &&
      linkedTerms.includes('koagulasi') &&
      linkedTerms.includes('torniket') &&
      linkedTerms.includes('awan panas');
    const elapsedMs = Math.round(performance.now() - t0);
    results.push({
      id: 'depth-glossary-and-image-keyword',
      group: 'Artikel',
      name: 'Kedalaman Sejarah WHO_IS/WHAT_IS (<=4000 Kata), Glosarium 621–623 & Kata Kunci Foto Murni',
      status: ok ? 'PASS' : 'FAIL',
      detail: `Kata kunci foto="${imgKeyword}" · Kedalaman WHO_IS (${einstein?.title ?? '-'}): ${whoWords} kata · Auto-tautan glosarium terdeteksi: [${linkedTerms.join(', ')}] (${elapsedMs} ms).`,
      durationMs: elapsedMs,
      ranAt: now(),
    });
  }

  // 9. Honest Native Platform Runtime Notice (Windows .exe & Android APK)
  results.push({
    id: 'platform-native-runtime',
    group: 'Platform',
    name: 'Uji Runtime Native Windows (.exe / SSD) & Android APK',
    status: 'NOT_TESTED',
    detail:
      'Pratinjau ini berjalan di lingkungan Web/Browser (IndexedDB). Binary Electron Windows (.exe) & Android APK (Capacitor) tidak dieksekusi langsung di sandbox browser.',
    ranAt: now(),
  });

  return results;
}
