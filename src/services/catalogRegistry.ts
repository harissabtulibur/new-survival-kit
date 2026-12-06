import { ARTICLE_BY_ID, ARTICLE_CATALOG } from '../data/catalog';
import { CATEGORIES } from '../data/categories';
import {
  ArticleCatalogItem,
  CategoryMeta,
  CustomCategoryRecord,
} from '../types/survival';

let activeCustomCatalog: ArticleCatalogItem[] = [];
let activeCustomById = new Map<string, ArticleCatalogItem>();
let activeCustomCategories: CustomCategoryRecord[] = [];
let activeCustomCatById = new Map<number, CategoryMeta>();

function customCategoryToMeta(cc: CustomCategoryRecord): CategoryMeta {
  return {
    id: cc.id,
    name: cc.name,
    slug: cc.slug,
    group: cc.domain,
    description: cc.description,
    localImage: '/src/assets/images/cat-39-petunjuk-dan-referensi.svg',
    imageSource: 'Kategori Kustom Lokal OSI',
    imageLicense: 'CC0 1.0 Public Domain',
    diagramType: 'ecology-cycle',
    requiresSafetyNotice: false,
    isWikiAtlas: false,
  };
}

export function syncDynamicRegistry(
  customCatalog: ArticleCatalogItem[],
  customCategories: CustomCategoryRecord[]
): void {
  activeCustomCatalog = customCatalog;
  activeCustomById = new Map(customCatalog.map((item) => [item.id, item]));
  activeCustomCategories = customCategories;
  activeCustomCatById = new Map(
    customCategories.map((cc) => [cc.id, customCategoryToMeta(cc)])
  );
}

export function getCombinedCatalog(): ArticleCatalogItem[] {
  if (activeCustomCatalog.length === 0) return ARTICLE_CATALOG;
  const merged = new Map<string, ArticleCatalogItem>();
  for (const item of ARTICLE_CATALOG) merged.set(item.id, item);
  for (const item of activeCustomCatalog) merged.set(item.id, item);
  return Array.from(merged.values());
}

export function getArticleByIdAny(id: string): ArticleCatalogItem | undefined {
  return activeCustomById.get(id) ?? ARTICLE_BY_ID.get(id);
}

export function getCombinedCategories(): CategoryMeta[] {
  if (activeCustomCategories.length === 0) return CATEGORIES;
  return [...CATEGORIES, ...activeCustomCategories.map(customCategoryToMeta)];
}

export function getCategoryByIdAny(id: number): CategoryMeta | undefined {
  return activeCustomCatById.get(id) ?? CATEGORIES.find((c) => c.id === id);
}

export function getNextCustomArticleId(customCatalog: ArticleCatalogItem[]): string {
  let maxId = ARTICLE_CATALOG.length;
  for (const item of customCatalog) {
    const n = parseInt(item.id, 10);
    if (!Number.isNaN(n) && n > maxId) maxId = n;
  }
  return String(maxId + 1).padStart(4, '0');
}

export function getNextCustomCategoryId(customCategories: CustomCategoryRecord[]): number {
  let maxId = CATEGORIES.reduce((m, c) => (c.id > m ? c.id : m), 0);
  for (const cc of customCategories) {
    if (cc.id > maxId) maxId = cc.id;
  }
  return maxId + 1;
}

export function slugifyText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80);
}
