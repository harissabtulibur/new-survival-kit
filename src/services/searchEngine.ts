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
  normCategory: string;
  normSummary: string;
  wikiExtra: string;
  titleWords: string[];
  keywordWords: string[];
  catWords: string[];
  summaryWords: string[];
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
    const normKeywords = item.keywords.map(normalizeText);
    const titleWords = normTitle.split(' ').filter(Boolean);
    const summaryWords = normSummary.split(' ').filter(Boolean);
    const catWords = normCategory.split(' ').filter(Boolean);
    const keywordWords = [
      ...normKeywords.flatMap((k) => k.split(' ').filter(Boolean)),
      ...(wikiExtra ? wikiExtra.split(' ').filter(Boolean) : []),
    ];
    const haystack = `${normTitle} ${normCategory} ${normSummary} ${normKeywords.join(' ')} ${wikiExtra}`;
    return {
      article: item,
      normTitle,
      titlePrimary,
      normCategory,
      normSummary,
      wikiExtra,
      titleWords,
      keywordWords,
      catWords,
      summaryWords,
      haystack,
    };
  });
  return cachedSearchIndex;
}

function fastTokenMatch(
  token: string,
  targetWords: string[],
  allowFuzzy: boolean
): 'exact' | 'prefix' | 'fuzzy' | null {
  if (targetWords.includes(token)) return 'exact';
  if (token.length >= 3 && targetWords.some((w) => w.startsWith(token))) return 'prefix';
  if (allowFuzzy && token.length >= 4) {
    const maxDist = token.length >= 7 ? 2 : 1;
    const firstChar = token[0];
    for (const w of targetWords) {
      if (w.length >= 4 && w[0] === firstChar && editDistance(token, w) <= maxDist) {
        return 'fuzzy';
      }
    }
  }
  return null;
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

    // For single-word queries, check exact word/prefix in title, keywords, category, summary
    // to prevent unrelated mid-word substring pollution (e.g. "kerusakan" matching "rusa").
    const hasWordOrPrefixHit = isSingleWord
      ? isDirectId ||
        entry.titleWords.some((w) => w === queryTokens[0] || (queryTokens[0].length >= 3 && w.startsWith(queryTokens[0]))) ||
        entry.keywordWords.some((w) => w === queryTokens[0] || (queryTokens[0].length >= 3 && w.startsWith(queryTokens[0]))) ||
        entry.catWords.some((w) => w === queryTokens[0] || (queryTokens[0].length >= 3 && w.startsWith(queryTokens[0]))) ||
        entry.summaryWords.some((w) => w === queryTokens[0] || (queryTokens[0].length >= 3 && w.startsWith(queryTokens[0])))
      : isDirectId || queryTokens.some((t) => entry.haystack.includes(t));

    const allowFuzzy = fuzzyEnabled && !hasWordOrPrefixHit && queryTokens.length <= 2;

    if (!hasWordOrPrefixHit && !allowFuzzy && !generated) continue;

    const bodyText = generated
      ? `${generated.basicExplanation.join(' ')} ${generated.toolsAndMaterials.join(' ')}`.toLowerCase()
      : '';

    let totalScore = 0;
    const matchedFields = new Set<string>();
    let matchedTokenCount = 0;

    // 1. Direct ID lookup ("0032" or "13298")
    if (isDirectId) {
      totalScore += 5000;
      matchedFields.add('ID Artikel');
      matchedTokenCount = queryTokens.length;
    }

    // 2. Full / primary title exact & prefix match (guarantees "rusa" -> "Rusa (Cervidae)" is #1)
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
      } else if (queryTokens.length >= 2 && entry.normCategory.includes(cleanQuery)) {
        totalScore += 850;
        matchedFields.add('Kategori Persis');
      }
    }

    // 3. Per-token strict tiering: Title First -> Keywords Second -> Category/Summary Third
    for (const token of queryTokens) {
      let tokenScore = 0;

      // Tier A: Title Words
      const titleMatch = fastTokenMatch(token, entry.titleWords, allowFuzzy);
      if (titleMatch === 'exact') {
        const isFirstWord = entry.titleWords[0] === token;
        tokenScore += isFirstWord ? 900 : 520;
        matchedFields.add('Judul');
      } else if (titleMatch === 'prefix') {
        tokenScore += entry.titleWords[0]?.startsWith(token) ? 300 : 210;
        matchedFields.add('Judul');
      } else if (titleMatch === 'fuzzy') {
        tokenScore += 85;
        matchedFields.add('Judul (Mirip)');
      }

      // Tier B: Keywords & Taxonomy Words
      const kwMatch = fastTokenMatch(token, entry.keywordWords, allowFuzzy);
      if (kwMatch === 'exact') {
        tokenScore += 140;
        matchedFields.add('Kata Kunci');
      } else if (kwMatch === 'prefix') {
        tokenScore += 75;
        matchedFields.add('Kata Kunci');
      } else if (kwMatch === 'fuzzy') {
        tokenScore += 32;
        matchedFields.add('Kata Kunci (Mirip)');
      }

      // Tier C: Category Words
      if (entry.catWords.includes(token)) {
        tokenScore += 42;
        matchedFields.add('Kategori');
      } else if (token.length >= 3 && entry.catWords.some((w) => w.startsWith(token))) {
        tokenScore += 18;
        matchedFields.add('Kategori');
      }

      // Tier D: Summary Words (strict word/prefix, never arbitrary substring)
      if (entry.summaryWords.includes(token)) {
        tokenScore += 20;
        matchedFields.add('Deskripsi');
      } else if (token.length >= 3 && entry.summaryWords.some((w) => w.startsWith(token))) {
        tokenScore += 9;
        matchedFields.add('Deskripsi');
      }

      // Tier E: Generated body whole-word check
      if (bodyText && new RegExp(`\\b${token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i').test(bodyText)) {
        tokenScore += 6;
        matchedFields.add('Isi Artikel');
      }

      if (tokenScore > 0) {
        matchedTokenCount++;
        totalScore += tokenScore;
      }
    }

    // Conciseness tie-breaker when title matched directly so shorter main articles beat long companion titles
    if (matchedFields.has('Judul') || matchedFields.has('Judul Awal') || matchedFields.has('Judul Persis')) {
      totalScore += Math.max(0, 24 - entry.titleWords.length);
    }

    // Multi-word bonus when all tokens appear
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

  results.sort((a, b) => b.score - a.score || a.article.numericId - b.article.numericId);
  return results.slice(0, limit);
}

export function getRelatedRecommendations(
  article: ArticleCatalogItem,
  limit = 5
): ArticleCatalogItem[] {
  const kw = new Set(article.keywords.map((k) => k.toLowerCase()));
  const catalog = getCombinedCatalog();
  const scored = catalog.filter((a) => a.id !== article.id).map((candidate) => {
    let score = 0;
    if (candidate.categoryId === article.categoryId) score += 10;
    if (article.parentArticleId && candidate.id === article.parentArticleId) score += 25;
    if (candidate.parentArticleId && candidate.parentArticleId === article.id) score += 20;
    for (const k of candidate.keywords) {
      if (kw.has(k.toLowerCase())) score += 6;
    }
    return { candidate, score };
  });

  scored.sort((a, b) => b.score - a.score || a.candidate.numericId - b.candidate.numericId);
  return scored.slice(0, limit).map((s) => s.candidate);
}
