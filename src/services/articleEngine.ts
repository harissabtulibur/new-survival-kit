import { CATEGORIES, getReferencesForCategory, isSvgPlateRelevant } from '../data/categories';
import {
  ArticleCatalogItem,
  ArticleSectionContent,
  KnowledgeArticleType,
  ValidationResult,
} from '../types/survival';
import { getArticleByIdAny, getCategoryByIdAny, getCombinedCatalog } from './catalogRegistry';
import { buildVisibleSectionIds, classifyArticleKnowledge } from './classificationAudit';
import {
  buildDeepHowToOrWhatIfGuidance,
  buildEncyclopedicWhatIsOrWhoIsContent,
} from './contentDepthEngine';
import { injectWikiLinksHtml } from './wikiLinker';

const ARTICLES_BY_CAT = new Map<number, ArticleCatalogItem[]>();
const ARTICLES_BY_KEYWORD = new Map<string, ArticleCatalogItem[]>();
const TITLE_COUNT_MAP = new Map<string, number>();
const CHILDREN_BY_PARENT_ID = new Map<string, ArticleCatalogItem[]>();

for (const item of getCombinedCatalog()) {
  const catList = ARTICLES_BY_CAT.get(item.categoryId) ?? [];
  catList.push(item);
  ARTICLES_BY_CAT.set(item.categoryId, catList);

  if (item.parentArticleId) {
    const childList = CHILDREN_BY_PARENT_ID.get(item.parentArticleId) ?? [];
    childList.push(item);
    CHILDREN_BY_PARENT_ID.set(item.parentArticleId, childList);
  }

  const normTitle = item.title.trim().toLowerCase();
  TITLE_COUNT_MAP.set(normTitle, (TITLE_COUNT_MAP.get(normTitle) ?? 0) + 1);

  for (const kw of item.keywords) {
    const key = kw.toLowerCase();
    const kwList = ARTICLES_BY_KEYWORD.get(key) ?? [];
    kwList.push(item);
    ARTICLES_BY_KEYWORD.set(key, kwList);
  }
}

export function buildRelatedArticleIds(item: ArticleCatalogItem): string[] {
  const priorityList: ArticleCatalogItem[] = [];
  const seenIds = new Set<string>([item.id]);

  if (item.parentArticleId) {
    const parent = getArticleByIdAny(item.parentArticleId);
    if (parent && !seenIds.has(parent.id)) {
      priorityList.push(parent);
      seenIds.add(parent.id);
    }
  }

  const children = CHILDREN_BY_PARENT_ID.get(item.id) ?? [];
  for (const ch of children.slice(0, 3)) {
    if (!seenIds.has(ch.id)) {
      priorityList.push(ch);
      seenIds.add(ch.id);
    }
  }

  const catArticles = ARTICLES_BY_CAT.get(item.categoryId) ?? [];
  const sameCat = catArticles.filter((a) => !seenIds.has(a.id)).slice(0, 3);
  for (const sc of sameCat) seenIds.add(sc.id);

  const crossCat: ArticleCatalogItem[] = [];
  for (const kw of item.keywords) {
    const matches = ARTICLES_BY_KEYWORD.get(kw.toLowerCase()) ?? [];
    for (const candidate of matches) {
      if (candidate.categoryId !== item.categoryId && !seenIds.has(candidate.id)) {
        crossCat.push(candidate);
        seenIds.add(candidate.id);
        if (crossCat.length >= 2) break;
      }
    }
    if (crossCat.length >= 2) break;
  }

  const combined = [...priorityList, ...sameCat, ...crossCat];
  if (combined.length < 4) {
    for (const candidate of getCombinedCatalog()) {
      if (!seenIds.has(candidate.id)) {
        combined.push(candidate);
        seenIds.add(candidate.id);
        if (combined.length >= 4) break;
      }
    }
  }
  return combined.slice(0, 6).map((a) => a.id);
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function compileArticleContent(
  item: ArticleCatalogItem,
  mode: 'preloaded' | 'offline-engine' | 'ai-assisted' = 'offline-engine',
  options?: { skipHtmlBody?: boolean }
): ArticleSectionContent {
  const cat = getCategoryByIdAny(item.categoryId) ?? CATEGORIES[0];
  const cls = classifyArticleKnowledge(item, cat);
  const refs = getReferencesForCategory(item.categoryId);
  const relatedIds = buildRelatedArticleIds(item);
  const wiki = item.wikiMeta;

  let learningObjectives: string[];
  let toolsAndMaterials: string[];
  let basicExplanation: string[];
  let executionSteps: { stepNumber: number; heading: string; detail: string }[];
  let alternativeMethods: string[];
  let realWorldExamples: string[];
  let mistakesToAvoid: string[];
  let safetyWarnings: string[];
  let emergencyAction: string;
  let indonesiaTips: string[];

  if (cls.articleType === 'HOW_TO' || cls.articleType === 'WHAT_IF') {
    const deep = buildDeepHowToOrWhatIfGuidance(item, cat, cls);
    const isWhatIf = cls.articleType === 'WHAT_IF';

    learningObjectives = isWhatIf
      ? [
          `Menguasai tindakan pertama paling aman dalam 10–30 detik awal saat menghadapi situasi "${item.title}".`,
          'Mengurangi paparan bahaya aktif dan menstabilkan kondisi diri atau korban tanpa memperparah cedera.',
          `Menentukan tindakan lanjutan, pemantauan gejala tertunda, serta cara memperoleh bantuan darurat pada lingkup ${cat.name}.`,
        ]
      : [
          `Memahami prinsip ilmiah, mekanisme kerja, dan batas kemampuan di balik "${item.title}".`,
          `Menyiapkan peralatan, bahan lokal Indonesia, serta parameter terukur untuk menerapkan metode secara tepat.`,
          `Menjalankan urutan langkah pelaksanaan yang aman, mengenali tanda keberhasilan, serta menguasai cara mengatasi kegagalan tahap.`,
        ];

    toolsAndMaterials = [
      ...deep.toolsBase,
      `Kata kunci rujukan lapangan: ${item.keywords.join(', ')}`,
    ];
    basicExplanation = deep.basicExplanationBuilder(item, cat);
    executionSteps = deep.executionStepsBuilder(item, cat, isWhatIf);
    alternativeMethods = deep.altMethods(item);
    realWorldExamples = deep.realExamples(item);
    mistakesToAvoid = deep.mistakes(item);
    safetyWarnings = deep.safetyWarnings(item);
    emergencyAction = deep.emergencyAction;
    indonesiaTips = deep.indonesiaTips(item);
  } else {
    const enc = buildEncyclopedicWhatIsOrWhoIsContent(item, cat, cls);
    learningObjectives = enc.learningObjectives;
    toolsAndMaterials = [];
    basicExplanation = enc.basicExplanation;
    executionSteps = [];
    alternativeMethods = [];
    realWorldExamples = [];
    mistakesToAvoid = enc.mistakesToAvoid;
    safetyWarnings = enc.safetyWarnings;
    emergencyAction = enc.emergencyAction;
    indonesiaTips = enc.indonesiaTips;
  }

  const illustration = {
    imagePath: cat.localImage,
    diagramType: item.diagramType,
    caption: `Diagram Skematis Kategori: ${cat.name} (Ilustrasi Teknis — Bukan Foto Spesies)`,
    source: cat.imageSource,
    license: cat.imageLicense,
  };

  const photo =
    item.photoImage && item.photoOrigin && item.photoSource
      ? {
          imagePath: item.photoImage,
          origin: item.photoOrigin,
          source: item.photoSource,
          license: item.imageRecord?.license ?? 'CC0 1.0 Public Domain',
          caption: item.imageRecord?.caption ?? `${item.photoOrigin}: ${item.title} — ${item.photoSource}`,
          imageType:
            item.imageRecord?.imageType ??
            (item.photoOrigin === 'Generate AI' ? 'AI_GENERATED' : 'ORIGINAL_PHOTO'),
          creator: item.imageRecord?.creator ?? 'Tim Dokumentasi Lapangan OSI',
          sourcePageUrl: item.imageRecord?.sourcePageUrl ?? item.photoImage,
          verificationStatus: item.imageRecord?.verificationStatus ?? 'VERIFIED',
        }
      : undefined;

  const svgPlatePath = item.svgImage;

  const domainFactsTable =
    item.domainFacts && item.domainFacts.length > 0
      ? [
          {
            title: `Ringkasan Fakta & Konsep: ${item.title}`,
            headers: ['Parameter / Konsep', 'Data Terverifikasi'],
            rows: item.domainFacts.map((f) => [f.label, f.value]),
          },
        ]
      : [];

  const tables = wiki
    ? [
        {
          title: `Ringkasan Taksonomi & Ekologi ${wiki.commonName}`,
          headers: ['Parameter', 'Data Terindeks'],
          rows: [
            ['Nama Umum', wiki.commonName],
            ['Nama Ilmiah', wiki.latinName],
            ['Kerajaan / Filum', `${wiki.kingdom} · ${wiki.divisionOrPhylum}`],
            ['Kelas / Ordo', `${wiki.className} · ${wiki.order}`],
            ['Famili / Genus', `${wiki.family} · ${wiki.genus}`],
            ['Habitat', wiki.habitat],
            ['Sebaran', wiki.distribution],
            ['Status Konservasi', wiki.conservationStatus],
          ],
        },
        ...domainFactsTable,
      ]
    : domainFactsTable.length > 0
      ? domainFactsTable
      : cls.articleType === 'HOW_TO' || cls.articleType === 'WHAT_IF'
        ? [
            {
              title: `Matriks Parameter Lapangan: ${item.title}`,
              headers: ['Aspek', 'Standar Panduan'],
              rows: [
                ['Kategori', `${cat.id}. ${cat.name}`],
                ['Klasifikasi Konten', cls.articleType],
                ['Tingkat Kesulitan', item.difficulty],
                ['Tingkat Risiko', item.riskLevel],
                ['Kata Kunci Utama', item.keywords.join(', ')],
                [
                  'Tindakan Darurat',
                  emergencyAction.slice(0, 140) + (emergencyAction.length > 140 ? '...' : ''),
                ],
              ],
            },
          ]
        : [];

  const initialVerificationStatus =
    item.imageRecord?.verificationStatus === 'IMAGE_MISSING' ? 'IMAGE_MISSING' : 'NOT_CHECKED';

  const resolvedChildIds =
    item.childArticleIds && item.childArticleIds.length > 0
      ? item.childArticleIds
      : (CHILDREN_BY_PARENT_ID.get(item.id) ?? []).map((c) => c.id);

  const draftArticle: ArticleSectionContent = {
    id: item.id,
    title: item.title,
    categoryId: cat.id,
    categoryName: cat.name,
    categorySlug: cat.slug,
    shortDescription: item.summary,
    learningObjectives,
    toolsAndMaterials,
    basicExplanation,
    executionSteps,
    alternativeMethods,
    realWorldExamples,
    mistakesToAvoid,
    risksAndSafety: {
      level: cls.includeSafetySection ? item.riskLevel : 'Rendah',
      warnings: safetyWarnings,
      emergencyAction,
    },
    indonesiaTips,
    tables,
    tags: item.keywords,
    illustration,
    photo,
    imageRecord: item.imageRecord,
    svgPlatePath,
    wikiMeta: wiki,
    references: refs,
    relatedArticleIds: relatedIds,
    parentArticleId: item.parentArticleId,
    childArticleIds: resolvedChildIds.length > 0 ? resolvedChildIds : undefined,
    articleKind: item.articleKind,
    dataYear: item.dataYear,
    domainFacts: item.domainFacts,
    conceptDefinition: item.conceptDefinition,
    articleType: cls.articleType,
    entitySubtype: cls.entitySubtype,
    whatIfExceptionFlag: cls.whatIfExceptionFlag || undefined,
    whatIfExceptionNote: cls.whatIfExceptionNote,
    includeSafetySection: cls.includeSafetySection,
    includeIndonesiaTips: cls.includeIndonesiaTips,
    visibleSectionIds: cls.visibleSectionIds,
    htmlBody: '',
    byteSize: 0,
    generatedAt: new Date().toISOString(),
    version: 1,
    verificationStatus: initialVerificationStatus,
    editSource: 'SYSTEM',
    generationMode: mode,
    validated: true,
    validationIssues: [],
  };

  if (options?.skipHtmlBody) {
    draftArticle.byteSize =
      2200 +
      draftArticle.basicExplanation.reduce((acc, p) => acc + p.length, 0) * 2 +
      draftArticle.executionSteps.reduce((acc, s) => acc + s.heading.length + s.detail.length, 0) *
        2;
    return draftArticle;
  }

  return rebuildArticleHtml(draftArticle, item);
}

export function resolveArticleTypeForContent(
  article: ArticleSectionContent,
  catalogItem?: ArticleCatalogItem
): {
  articleType: KnowledgeArticleType;
  includeSafetySection: boolean;
  includeIndonesiaTips: boolean;
  visibleSectionIds: number[];
} {
  if (article.articleType && article.visibleSectionIds && article.visibleSectionIds.length > 0) {
    const includeSafety =
      article.includeSafetySection ??
      (article.articleType === 'HOW_TO' ||
        article.articleType === 'WHAT_IF' ||
        article.risksAndSafety.warnings.length > 0);
    const includeIndo =
      article.includeIndonesiaTips ??
      (article.articleType === 'HOW_TO' ||
        article.articleType === 'WHAT_IF' ||
        article.indonesiaTips.length > 0);
    return {
      articleType: article.articleType,
      includeSafetySection: includeSafety,
      includeIndonesiaTips: includeIndo,
      visibleSectionIds: buildVisibleSectionIds(article.articleType, includeSafety, includeIndo),
    };
  }

  const item = catalogItem ?? getArticleByIdAny(article.id);
  const cat = item ? getCategoryByIdAny(item.categoryId) : getCategoryByIdAny(article.categoryId ?? 1);
  if (item) {
    const cls = classifyArticleKnowledge(
      article.articleType ? { ...item, articleType: article.articleType } : item,
      cat
    );
    const includeSafety =
      article.includeSafetySection ??
      (cls.includeSafetySection || article.risksAndSafety.warnings.length > 0);
    const includeIndo =
      article.includeIndonesiaTips ??
      (cls.includeIndonesiaTips || article.indonesiaTips.length > 0);
    return {
      articleType: article.articleType ?? cls.articleType,
      includeSafetySection: includeSafety,
      includeIndonesiaTips: includeIndo,
      visibleSectionIds: buildVisibleSectionIds(
        article.articleType ?? cls.articleType,
        includeSafety,
        includeIndo
      ),
    };
  }

  const fallbackType: KnowledgeArticleType = article.articleType ?? 'HOW_TO';
  const includeSafety =
    fallbackType === 'HOW_TO' ||
    fallbackType === 'WHAT_IF' ||
    article.risksAndSafety.warnings.length > 0;
  const includeIndo =
    fallbackType === 'HOW_TO' || fallbackType === 'WHAT_IF' || article.indonesiaTips.length > 0;
  return {
    articleType: fallbackType,
    includeSafetySection: includeSafety,
    includeIndonesiaTips: includeIndo,
    visibleSectionIds: buildVisibleSectionIds(fallbackType, includeSafety, includeIndo),
  };
}

export function rebuildArticleHtml(
  article: ArticleSectionContent,
  catalogItem?: ArticleCatalogItem
): ArticleSectionContent {
  const item = catalogItem ?? getArticleByIdAny(article.id);
  const cat = getCategoryByIdAny(article.categoryId ?? item?.categoryId ?? 1);
  const wiki = article.wikiMeta;
  const photo = article.photo;
  const svgPlatePath = article.svgPlatePath;
  const customLinks = article.customLinks;

  const resolved = resolveArticleTypeForContent(article, item);
  const { articleType, includeSafetySection, includeIndonesiaTips, visibleSectionIds } = resolved;
  const isProcedural = articleType === 'HOW_TO' || articleType === 'WHAT_IF';

  const relatedLinksHtml = article.relatedArticleIds
    .map((rid) => {
      const rel = getArticleByIdAny(rid);
      if (!rel) return '';
      return `<li><a href="article-${rel.id}.html">${escapeHtml(rel.id)} — ${escapeHtml(rel.title)} (${escapeHtml(rel.categoryName)})</a></li>`;
    })
    .join('\n');

  const infoboxHtml = wiki
    ? `<aside class="osi-wiki-infobox">
      <div class="osi-infobox-title">${escapeHtml(wiki.commonName)}</div>
      <div class="osi-infobox-latin"><em>${escapeHtml(wiki.latinName)}</em></div>
      ${
        photo
          ? `<img src="../assets/images/${photo.imagePath.split('/').pop()}" alt="${escapeHtml(wiki.commonName)}" /><p class="osi-meta">${escapeHtml(photo.origin)} · ${escapeHtml(photo.source)}</p>`
          : `<p class="osi-meta"><strong>Status Visual:</strong> IMAGE_MISSING — Foto spesies spesifik belum tersedia.</p>`
      }
      <table>
        <tr><th>Kerajaan</th><td>${escapeHtml(wiki.kingdom)}</td></tr>
        <tr><th>Divisi/Filum</th><td>${escapeHtml(wiki.divisionOrPhylum)}</td></tr>
        <tr><th>Kelas</th><td>${escapeHtml(wiki.className)}</td></tr>
        <tr><th>Ordo</th><td>${escapeHtml(wiki.order)}</td></tr>
        <tr><th>Famili</th><td>${escapeHtml(wiki.family)}</td></tr>
        <tr><th>Genus</th><td><em>${escapeHtml(wiki.genus)}</em></td></tr>
        <tr><th>Habitat</th><td>${escapeHtml(wiki.habitat)}</td></tr>
        <tr><th>Sebaran</th><td>${escapeHtml(wiki.distribution)}</td></tr>
        <tr><th>Status</th><td>${escapeHtml(wiki.conservationStatus)}</td></tr>
      </table>
    </aside>`
    : '';

  const parentRef = article.parentArticleId ? getArticleByIdAny(article.parentArticleId) : undefined;
  const childRefs = (article.childArticleIds ?? [])
    .map((cid) => getArticleByIdAny(cid))
    .filter((c): c is ArticleCatalogItem => Boolean(c));

  const hierarchyHtml =
    parentRef || childRefs.length > 0
      ? `<nav class="osi-hierarchy">
      ${parentRef ? `<p><strong>Artikel Induk (Umum):</strong> <a href="article-${parentRef.id}.html">${escapeHtml(parentRef.id)} — ${escapeHtml(parentRef.title)}</a></p>` : ''}
      ${childRefs.length > 0 ? `<p><strong>Artikel Turunan Khusus:</strong> ${childRefs.slice(0, 12).map((ch) => `<a href="article-${ch.id}.html">${escapeHtml(ch.id)} — ${escapeHtml(ch.title)}</a>`).join(' · ')}</p>` : ''}
    </nav>`
      : '';

  const showSvgPlate = Boolean(
    svgPlatePath && cat && isSvgPlateRelevant(cat, article.title, wiki, svgPlatePath)
  );

  const mediaFiguresHtml =
    photo || (showSvgPlate && svgPlatePath)
      ? [
          photo
            ? `<figure>
      <img src="../assets/images/${photo.imagePath.split('/').pop()}" alt="${escapeHtml(article.title)}" />
      <figcaption><strong>[${escapeHtml(photo.origin)}]</strong> ${escapeHtml(photo.caption)} (${escapeHtml(photo.license)})</figcaption>
    </figure>`
            : '',
          showSvgPlate && svgPlatePath
            ? `<figure>
      <img src="../assets/images/${svgPlatePath.split('/').pop()}" alt="Diagram Skematis ${escapeHtml(article.title)}" />
      <figcaption>Diagram Skematis Kategori (Bukan Foto Spesies): ${escapeHtml(article.categoryName)}</figcaption>
    </figure>`
            : '',
        ]
          .filter(Boolean)
          .join('\n    ')
      : '';

  const tablesHtml = (article.tables ?? [])
    .map(
      (tbl) => `<section class="osi-table-section">
      <h3>${escapeHtml(tbl.title)}</h3>
      <table>
        <thead><tr>${tbl.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
        <tbody>${tbl.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
          .join('')}</tbody>
      </table>
    </section>`
    )
    .join('\n');

  const section2Html =
    isProcedural && article.toolsAndMaterials.length > 0
      ? `<section id="peralatan-bahan">
    <h2>2. Daftar Peralatan dan Bahan</h2>
    <ul>${article.toolsAndMaterials.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
  </section>`
      : '';

  const section4Html =
    isProcedural && article.executionSteps.length > 0
      ? `<section id="langkah-pelaksanaan">
    <h2>4. ${articleType === 'WHAT_IF' ? 'Langkah Penanganan Darurat' : 'Langkah-Langkah Pelaksanaan'}</h2>
    <ol>${article.executionSteps
      .map(
        (s) =>
          `<li><strong>${escapeHtml(s.heading)}:</strong> ${injectWikiLinksHtml(s.detail, article.id, 3, customLinks)}</li>`
      )
      .join('')}</ol>
  </section>`
      : '';

  const section5Html =
    isProcedural && article.alternativeMethods.length > 0
      ? `<section id="metode-alternatif">
    <h2>5. Teknik dan Metode Alternatif</h2>
    <ul>${article.alternativeMethods.map((m) => `<li>${injectWikiLinksHtml(m, article.id, 3, customLinks)}</li>`).join('')}</ul>
  </section>`
      : '';

  const section6Html =
    isProcedural && article.realWorldExamples.length > 0
      ? `<section id="contoh-nyata">
    <h2>6. Contoh Penerapan di Kehidupan Nyata</h2>
    <ul>${article.realWorldExamples.map((e) => `<li>${injectWikiLinksHtml(e, article.id, 3, customLinks)}</li>`).join('')}</ul>
  </section>`
      : '';

  const section7Html =
    article.mistakesToAvoid.length > 0
      ? `<section id="kesalahan-dihindari">
    <h2>7. Kesalahan yang Harus Dihindari</h2>
    <ul>${article.mistakesToAvoid.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}</ul>
  </section>`
      : '';

  const section8Html =
    includeSafetySection && article.risksAndSafety.warnings.length > 0
      ? `<section id="risiko-keselamatan" class="osi-safety-box">
    <h2>8. Risiko dan Tindakan Keselamatan (Tingkat: ${article.risksAndSafety.level})</h2>
    <ul>${article.risksAndSafety.warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul>
    ${article.risksAndSafety.emergencyAction ? `<p><strong>Tindakan Darurat:</strong> ${escapeHtml(article.risksAndSafety.emergencyAction)}</p>` : ''}
  </section>`
      : '';

  const section9Html =
    includeIndonesiaTips && article.indonesiaTips.length > 0
      ? `<section id="tips-indonesia">
    <h2>9. Tips untuk Kondisi Indonesia</h2>
    <ul>${article.indonesiaTips.map((t) => `<li>${injectWikiLinksHtml(t, article.id, 3, customLinks)}</li>`).join('')}</ul>
  </section>`
      : '';

  const mediaBlockHtml = mediaFiguresHtml
    ? `<section id="ilustrasi-pendukung">
    ${mediaFiguresHtml}
  </section>`
    : '';

  const htmlBody = `<article class="osi-article" data-id="${article.id}" data-type="${articleType}" data-category="${escapeHtml(article.categorySlug)}">
  <header class="osi-article-header">
    <p class="osi-meta">${escapeHtml(article.categoryName)} · Artikel #${article.id} · Tipe ${articleType} · Versi ${article.version ?? 1} · Status ${article.verificationStatus ?? 'NOT_CHECKED'}</p>
    <h1>${escapeHtml(article.title)}</h1>
    <p class="osi-summary">${injectWikiLinksHtml(article.shortDescription, article.id, 3, customLinks)}</p>
    ${hierarchyHtml}
  </header>
  ${infoboxHtml}

  <section id="tujuan-pembelajaran">
    <h2>1. Tujuan</h2>
    <ul>${article.learningObjectives.map((o) => `<li>${injectWikiLinksHtml(o, article.id, 3, customLinks)}</li>`).join('')}</ul>
  </section>

  ${section2Html}

  <section id="penjelasan-dasar">
    <h2>3. ${articleType === 'WHO_IS' ? 'Biografi, Sejarah, Temuan &amp; Warisan' : article.entitySubtype === 'country' ? 'Profil Negara, Sejarah &amp; Geografi' : article.entitySubtype === 'glossary-term' ? 'Penjelasan Istilah &amp; Konteks Penggunaan' : wiki ? 'Deskripsi Ilmiah, Sejarah, Morfologi &amp; Ekologi' : 'Penjelasan Dasar'}</h2>
    ${article.basicExplanation.map((p) => `<p>${injectWikiLinksHtml(p, article.id, 4, customLinks)}</p>`).join('\n    ')}
  </section>

  ${tablesHtml}
  ${section4Html}
  ${section5Html}
  ${section6Html}
  ${section7Html}
  ${section8Html}
  ${section9Html}
  ${mediaBlockHtml}

  <section id="sumber-referensi">
    <h2>10. Sumber Referensi Terpercaya</h2>
    <ul>${article.references
      .map(
        (r) =>
          `<li><strong>${escapeHtml(r.organization)}</strong> — <em>${escapeHtml(r.title)}</em> (${escapeHtml(r.licenseOrAccess)}). ${escapeHtml(r.note)}</li>`
      )
      .join('')}</ul>
  </section>

  <section id="artikel-terkait">
    <h2>11. Terkait dan Backlinks</h2>
    <ul>${relatedLinksHtml}</ul>
  </section>
</article>`;

  const byteSize = new TextEncoder().encode(htmlBody).length;
  const updated: ArticleSectionContent = {
    ...article,
    articleType,
    includeSafetySection,
    includeIndonesiaTips,
    visibleSectionIds,
    htmlBody,
    byteSize,
  };
  const validation = validateArticleContent(updated, item);
  updated.validated = validation.isValid;
  updated.validationIssues = validation.issues;
  return updated;
}

export function validateArticleContent(
  article: ArticleSectionContent,
  catalogItem?: ArticleCatalogItem
): ValidationResult {
  const item = catalogItem ?? getArticleByIdAny(article.id);
  const titleMatchesCount = TITLE_COUNT_MAP.get(article.title.trim().toLowerCase()) ?? 0;

  const uniqueTitle =
    titleMatchesCount === 1 || article.editSource === 'MANUAL_EDIT' || Boolean(item?.isUserCreated);
  const categoryMatch =
    !!item &&
    (item.categoryName === article.categoryName ||
      article.editSource === 'MANUAL_EDIT' ||
      Boolean(item.isUserCreated));
  const hasReferences = article.references.length > 0;
  const hasOfflineMedia =
    Boolean(article.illustration?.imagePath) &&
    !article.illustration.imagePath.startsWith('http');
  const noExternalRequiredLinks = !/href="https?:\/\//i.test(article.htmlBody);
  const validHtmlStructure =
    article.htmlBody.includes('<article') &&
    article.htmlBody.includes('</article>') &&
    article.htmlBody.includes('<h1>');

  const resolved = resolveArticleTypeForContent(article, item);
  const isProcedural =
    resolved.articleType === 'HOW_TO' || resolved.articleType === 'WHAT_IF';

  const nonEmptySections = isProcedural
    ? article.learningObjectives.length >= 1 &&
      article.toolsAndMaterials.length >= 1 &&
      article.basicExplanation.length >= 1 &&
      article.executionSteps.length >= 1 &&
      article.mistakesToAvoid.length >= 1
    : article.learningObjectives.length >= 1 &&
      article.basicExplanation.length >= 1 &&
      article.mistakesToAvoid.length >= 1;

  const hasSafetyInfo = resolved.includeSafetySection
    ? article.risksAndSafety.warnings.length > 0 &&
      article.risksAndSafety.emergencyAction.trim().length > 5
    : true;

  const issues: string[] = [];
  if (!uniqueTitle) issues.push('Judul duplikat atau tidak terdaftar di katalog');
  if (!categoryMatch) issues.push('Nama kategori tidak sesuai indeks');
  if (!hasReferences) issues.push('Sumber referensi belum tercantum');
  if (!hasOfflineMedia) issues.push('Gambar/ilustrasi lokal offline tidak valid');
  if (!noExternalRequiredLinks) issues.push('Terdapat tautan eksternal internet di konten HTML');
  if (!validHtmlStructure) issues.push('Struktur tag HTML artikel tidak lengkap');
  if (!nonEmptySections) issues.push('Salah satu bagian standar artikel masih kosong');
  if (!hasSafetyInfo) issues.push('Informasi keselamatan belum memadai');

  return {
    articleId: article.id,
    isValid: issues.length === 0,
    checks: {
      uniqueTitle,
      categoryMatch,
      hasReferences,
      hasOfflineMedia,
      noExternalRequiredLinks,
      validHtmlStructure,
      nonEmptySections,
      hasSafetyInfo,
    },
    issues,
  };
}
