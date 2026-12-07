import { getCombinedCatalog } from './catalogRegistry';
import { ArticleCatalogItem, ArticleSectionContent, DifficultyLevel, RiskLevel } from '../types/survival';

export type SearchScope = 'all' | 'wiki-flora' | 'wiki-fauna' | 'survival' | 'universal';

export interface SearchQueryOptions {
  query: string;
  categoryId?: number | 'all';
  scope?: SearchScope;
  difficulty?: DifficultyLevel | 'all';
  riskLevel?: RiskLevel | 'all';
  onlyGenerated?: boolean;
  fuzzyEnabled?: boolean;
  generatedMap?: Map<string, ArticleSectionContent>;
  limit?: number;
}

export interface SearchResultItem {
  article: ArticleCatalogItem;
  score: number;
  isGenerated: boolean;
  matchedFields: string[];
}

export function isCategoryInScope(categoryId: number, scope: SearchScope): boolean {
  if (scope === 'all') return true;
  if (scope === 'survival') return categoryId <= 300;
  const isFlora =
    (categoryId >= 301 && categoryId <= 335) ||
    (categoryId >= 420 && categoryId <= 422);
  const isFauna =
    (categoryId >= 336 && categoryId <= 370) ||
    categoryId === 396 ||
    (categoryId >= 411 && categoryId <= 419) ||
    categoryId === 436 ||
    categoryId === 437;
  if (scope === 'wiki-flora') return isFlora;
  if (scope === 'wiki-fauna') return isFauna;
  if (scope === 'universal') return categoryId >= 371 && !isFlora && !isFauna;
  return true;
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\bempat\b/g, '4')
    .replace(/\s+/g, ' ')
    .trim();
}

// Fast bounded Levenshtein distance for typo-tolerant Indonesian search
function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 99;
  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);

  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[n];
}

interface IndexedSearchEntry {
  article: ArticleCatalogItem;
  normTitle: string;
  titlePrimary: string;
  titleWordCount: number;
  paddedTitle: string;
  paddedKeywords: string;
  paddedCategory: string;
  paddedSummary: string;
  haystack: string;
}

let cachedSearchIndex: IndexedSearchEntry[] | null = null;
let categoryAliasesMap: Map<number, string[]> = new Map();

export function invalidateSearchIndex(): void {
  cachedSearchIndex = null;
}

export function setSearchCategoryAliases(aliases: Map<number, string[]>): void {
  categoryAliasesMap = aliases;
  cachedSearchIndex = null;
}

function getSearchIndex(): IndexedSearchEntry[] {
  if (cachedSearchIndex) return cachedSearchIndex;
  const catalog = getCombinedCatalog();
  cachedSearchIndex = catalog.map((item) => {
    const normTitle = normalizeText(item.title);
    const primaryRaw = item.title.split('(')[0].split('/')[0].trim();
    const titlePrimary = normalizeText(primaryRaw) || normTitle;
    const aliases = categoryAliasesMap.get(item.categoryId) ?? [];
    const normCategory = normalizeText(`${item.categoryName} ${aliases.join(' ')}`);
    const normSummary = normalizeText(item.summary);
    const wikiExtra = item.wikiMeta
      ? normalizeText(
          `${item.wikiMeta.commonName} ${item.wikiMeta.latinName} ${item.wikiMeta.family} ${item.wikiMeta.habitat} ${item.wikiMeta.distribution}`
        )
      : '';
    const normKeywords = normalizeText(`${item.keywords.join(' ')} ${wikiExtra}`);
    const titleWordCount = normTitle ? normTitle.split(' ').length : 1;

    return {
      article: item,
      normTitle,
      titlePrimary,
      titleWordCount,
      paddedTitle: ` ${normTitle} `,
      paddedKeywords: ` ${normKeywords} `,
      paddedCategory: ` ${normCategory} `,
      paddedSummary: ` ${normSummary} `,
      haystack: ` ${normTitle} ${normCategory} ${normSummary} ${normKeywords} `,
    };
  });
  return cachedSearchIndex;
}

function paddedMatch(
  token: string,
  paddedText: string
): 'exact' | 'prefix' | null {
  if (paddedText.includes(` ${token} `)) return 'exact';
  if (token.length >= 3 && paddedText.includes(` ${token}`)) return 'prefix';
  return null;
}

function fuzzyMatchInText(token: string, normText: string): boolean {
  if (token.length < 4 || !normText) return false;
  const maxDist = token.length >= 7 ? 2 : 1;
  const firstChar = token[0];
  let start = 0;
  const len = normText.length;
  while (start < len) {
    let end = normText.indexOf(' ', start);
    if (end === -1) end = len;
    const wLen = end - start;
    if (wLen >= 4 && normText[start] === firstChar && Math.abs(wLen - token.length) <= maxDist) {
      if (editDistance(token, normText.slice(start, end)) <= maxDist) {
        return true;
      }
    }
    start = end + 1;
  }
  return false;
}

export function searchArticles(options: SearchQueryOptions): SearchResultItem[] {
  const {
    query,
    categoryId = 'all',
    scope = 'all',
    difficulty = 'all',
    riskLevel = 'all',
    onlyGenerated = false,
    fuzzyEnabled = true,
    generatedMap,
    limit = 100,
  } = options;

  const cleanQuery = normalizeText(query);
  const queryTokens = cleanQuery ? cleanQuery.split(' ').filter(Boolean) : [];
  const isSingleWord = queryTokens.length === 1;
  const index = getSearchIndex();

  const results: SearchResultItem[] = [];
  const fuzzyCandidates: IndexedSearchEntry[] = [];

  for (const entry of index) {
    const item = entry.article;
    if (categoryId !== 'all' && item.categoryId !== categoryId) continue;
    if (!isCategoryInScope(item.categoryId, scope)) continue;
    if (difficulty !== 'all' && item.difficulty !== difficulty) continue;
    if (riskLevel !== 'all' && item.riskLevel !== riskLevel) continue;

    const generated = generatedMap?.get(item.id);
    const isGenerated = Boolean(generated);
    if (onlyGenerated && !isGenerated) continue;

    if (queryTokens.length === 0) {
      results.push({
        article: item,
        score: isGenerated ? 10 : 1,
        isGenerated,
        matchedFields: [],
      });
      continue;
    }

    const isDirectId = item.id === cleanQuery || String(item.numericId) === cleanQuery;
    const tok0 = queryTokens[0];

    const hasFastHit = isSingleWord
      ? isDirectId ||
        paddedMatch(tok0, entry.paddedTitle) !== null ||
        paddedMatch(tok0, entry.paddedKeywords) !== null ||
        paddedMatch(tok0, entry.paddedCategory) !== null ||
        paddedMatch(tok0, entry.paddedSummary) !== null
      : isDirectId || queryTokens.some((t) => entry.haystack.includes(t.length >= 3 ? ` ${t}` : ` ${t} `));

    if (!hasFastHit) {
      if (fuzzyEnabled && queryTokens.length <= 2) {
        fuzzyCandidates.push(entry);
      }
      continue;
    }

    let totalScore = 0;
    const matchedFields = new Set<string>();
    let matchedTokenCount = 0;

    if (isDirectId) {
      totalScore += 5000;
      matchedFields.add('ID Artikel');
      matchedTokenCount = queryTokens.length;
    }

    if (cleanQuery.length >= 2) {
      if (entry.normTitle === cleanQuery || entry.titlePrimary === cleanQuery) {
        totalScore += 2500;
        matchedFields.add('Judul Persis');
      } else if (entry.titlePrimary.startsWith(cleanQuery) || entry.normTitle.startsWith(cleanQuery)) {
        totalScore += 1100;
        matchedFields.add('Judul Awal');
      } else if (entry.normTitle.includes(cleanQuery)) {
        totalScore += 320;
        matchedFields.add('Judul');
      } else if (queryTokens.length >= 2 && entry.paddedCategory.includes(cleanQuery)) {
        totalScore += 850;
        matchedFields.add('Kategori Persis');
      }
    }

    for (const token of queryTokens) {
      let tokenScore = 0;

      const titleMatch = paddedMatch(token, entry.paddedTitle);
      if (titleMatch === 'exact') {
        const isFirstWord = entry.normTitle.startsWith(`${token} `) || entry.normTitle === token;
        tokenScore += isFirstWord ? 900 : 520;
        matchedFields.add('Judul');
      } else if (titleMatch === 'prefix') {
        tokenScore += entry.normTitle.startsWith(token) ? 300 : 210;
        matchedFields.add('Judul');
      }

      const kwMatch = paddedMatch(token, entry.paddedKeywords);
      if (kwMatch === 'exact') {
        tokenScore += 140;
        matchedFields.add('Kata Kunci');
      } else if (kwMatch === 'prefix') {
        tokenScore += 75;
        matchedFields.add('Kata Kunci');
      }

      const catMatch = paddedMatch(token, entry.paddedCategory);
      if (catMatch === 'exact') {
        tokenScore += 42;
        matchedFields.add('Kategori');
      } else if (catMatch === 'prefix') {
        tokenScore += 18;
        matchedFields.add('Kategori');
      }

      const sumMatch = paddedMatch(token, entry.paddedSummary);
      if (sumMatch === 'exact') {
        tokenScore += 20;
        matchedFields.add('Deskripsi');
      } else if (sumMatch === 'prefix') {
        tokenScore += 9;
        matchedFields.add('Deskripsi');
      }

      if (tokenScore > 0) {
        matchedTokenCount++;
        totalScore += tokenScore;
      }
    }

    // Light bonus for user-edited/saved body matches without heavy RegExp
    if (generated && queryTokens.length > 0 && generated.editSource === 'MANUAL_EDIT') {
      const bodySample = generated.basicExplanation[0]?.toLowerCase() ?? '';
      if (bodySample && queryTokens.some((t) => bodySample.includes(t))) {
        totalScore += 8;
        matchedFields.add('Isi Artikel');
      }
    }

    if (matchedFields.has('Judul') || matchedFields.has('Judul Awal') || matchedFields.has('Judul Persis')) {
      totalScore += Math.max(0, 24 - entry.titleWordCount);
    }

    if (matchedTokenCount === queryTokens.length && queryTokens.length > 1) {
      totalScore += 120;
    }

    if (totalScore > 0) {
      if (isGenerated) totalScore += 3;
      results.push({
        article: item,
        score: totalScore,
        isGenerated,
        matchedFields: Array.from(matchedFields),
      });
    }
  }

  // Pass 2: Run bounded Levenshtein fuzzy search ONLY if exact/prefix hits are sparse (< 15)
  if (fuzzyEnabled && queryTokens.length > 0 && queryTokens.length <= 2 && results.length < 15) {
    for (const entry of fuzzyCandidates) {
      let fuzzyScore = 0;
      const matchedFields = new Set<string>();
      for (const token of queryTokens) {
        if (fuzzyMatchInText(token, entry.normTitle)) {
          fuzzyScore += 85;
          matchedFields.add('Judul (Mirip)');
        } else if (fuzzyMatchInText(token, entry.paddedKeywords.trim())) {
          fuzzyScore += 32;
          matchedFields.add('Kata Kunci (Mirip)');
        }
      }
      if (fuzzyScore > 0) {
        const isGenerated = Boolean(generatedMap?.has(entry.article.id));
        results.push({
          article: entry.article,
          score: fuzzyScore + (isGenerated ? 3 : 0),
          isGenerated,
          matchedFields: Array.from(matchedFields),
        });
      }
    }
  }

  results.sort((a, b) => b.score - a.score || a.article.numericId - b.article.numericId);
  return results.slice(0, limit);
}

export function getRelatedRecommendations(
  article: ArticleCatalogItem,
  limit = 5
): ArticleCatalogItem[] {
  const kw = new Set(article.keywords.map((k) => k.toLowerCase()));
  const catalog = getCombinedCatalog();
  const top: { candidate: ArticleCatalogItem; score: number }[] = [];

  for (const candidate of catalog) {
    if (candidate.id === article.id) continue;
    let score = 0;
    if (candidate.categoryId === article.categoryId) score += 10;
    if (article.parentArticleId && candidate.id === article.parentArticleId) score += 25;
    if (candidate.parentArticleId && candidate.parentArticleId === article.id) score += 20;
    for (const k of candidate.keywords) {
      if (kw.has(k.toLowerCase())) score += 6;
    }
    if (score === 0 && top.length >= limit) continue;

    top.push({ candidate, score });
    if (top.length > limit * 4) {
      top.sort((a, b) => b.score - a.score || a.candidate.numericId - b.candidate.numericId);
      top.length = limit;
    }
  }

  top.sort((a, b) => b.score - a.score || a.candidate.numericId - b.candidate.numericId);
  return top.slice(0, limit).map((s) => s.candidate);
}
