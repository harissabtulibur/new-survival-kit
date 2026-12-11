import { APP_INFO } from '../config/appInfo';
import { ARTICLE_BY_ID, ARTICLE_CATALOG, CATEGORY_STATS } from '../data/catalog';
import { CATEGORIES, PHOTO_ASSET_INFO } from '../data/categories';
import {
  AppSettings,
  ArticleAuditRecord,
  ArticleCatalogItem,
  ArticleRevision,
  ArticleSectionContent,
  AuditLogEntry,
  BatchCheckpoint,
  BrowserTab,
  CustomCategoryRecord,
  DatabaseBackupBundle,
  StorageReport,
  StoredImageAsset,
} from '../types/survival';
import { compileArticleContent } from './articleEngine';

const DB_NAME = 'offline_survival_internet_db';
const DB_VERSION = 3;
const STORE_ARTICLES = 'articles';
const STORE_META = 'meta';
const STORE_REVISIONS = 'revisions';
const STORE_AUDIT_RECORDS = 'audit_records';
const STORE_AUDIT_LOGS = 'audit_logs';
const STORE_CUSTOM_CATALOG = 'custom_catalog';
const STORE_CUSTOM_CATEGORIES = 'custom_categories';
const STORE_IMAGES = 'stored_images';

const MAX_8GB_BYTES = 8 * 1024 * 1024 * 1024; // 8 GB
const UPGRADE_FLAG_KEY = 'osi_v10_lite_4gb_ram';
const SETTINGS_STORAGE_KEY = 'osi_app_settings_v2';
const TABS_SESSION_KEY = 'osi_browser_tabs_v2';

export const DEFAULT_APP_SETTINGS: AppSettings = {
  theme: 'light',
  fontSize: 'md',
  fontFamily: 'serif-body',
  paragraphSpacing: 'normal',
  articleWidth: 'standard',
  imageSize: 'medium',
  directoryLayout: 'list',
  density: 'comfortable',
  language: 'id',

  maxTabs: 12,
  restoreTabsOnStartup: true,
  linkBehavior: 'active-tab',
  confirmTabCloseWithDraft: true,

  showReferences: true,
  showRelatedAndBacklinks: true,
  showMetadataPanel: true,
  readingMode: false,
  autosaveDrafts: true,
  confirmUnsavedLeave: true,

  defaultSearchScope: 'all',
  fuzzySearchEnabled: true,
  searchSortBy: 'relevance',
  searchResultLimit: 120,

  showImages: true,
  showImageSource: true,
  showImageLicense: true,
  thumbnailSize: 'md',

  externalStoragePath: 'Documents/OfflineSurvivalInternet/Database',
  androidSafUri:
    'content://com.android.externalstorage.documents/tree/primary%3ADownload%2FOfflineSurvival',
  storageWarningThresholdPct: 85,

  appMode: 'offline',
  browserHomeUrl: 'https://www.google.com',
  browserBookmarks: [
    { title: 'Google', url: 'https://www.google.com' },
    { title: 'DuckDuckGo', url: 'https://html.duckduckgo.com/html/' },
    { title: 'Wikipedia Indonesia', url: 'https://id.wikipedia.org' },
    { title: 'Wikimedia Commons', url: 'https://commons.wikimedia.org' },
    { title: 'BMKG Cuaca & Gempa', url: 'https://www.bmkg.go.id' },
    { title: 'BNPB Indonesia', url: 'https://www.bnpb.go.id' },
    { title: 'GBIF Biodiversitas', url: 'https://www.gbif.org' },
  ],
  autoCheckOnlineUpdates: false,
};

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB tidak tersedia'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_ARTICLES)) {
        db.createObjectStore(STORE_ARTICLES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORE_REVISIONS)) {
        const revStore = db.createObjectStore(STORE_REVISIONS, { keyPath: 'revisionId' });
        revStore.createIndex('objectId', 'objectId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_AUDIT_RECORDS)) {
        db.createObjectStore(STORE_AUDIT_RECORDS, { keyPath: 'articleId' });
      }
      if (!db.objectStoreNames.contains(STORE_AUDIT_LOGS)) {
        db.createObjectStore(STORE_AUDIT_LOGS, { keyPath: 'logId' });
      }
      if (!db.objectStoreNames.contains(STORE_CUSTOM_CATALOG)) {
        db.createObjectStore(STORE_CUSTOM_CATALOG, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_CUSTOM_CATEGORIES)) {
        db.createObjectStore(STORE_CUSTOM_CATEGORIES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_IMAGES)) {
        db.createObjectStore(STORE_IMAGES, { keyPath: 'hash' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// Memory fallback if IndexedDB is blocked in strict sandbox
const memoryArticles = new Map<string, ArticleSectionContent>();
const memoryRevisions = new Map<string, ArticleRevision>();
const memoryAuditRecords = new Map<string, ArticleAuditRecord>();
const memoryAuditLogs: AuditLogEntry[] = [];
const memoryCustomCatalog = new Map<string, ArticleCatalogItem>();
const memoryCustomCategories = new Map<number, CustomCategoryRecord>();
const memoryStoredImages = new Map<string, StoredImageAsset>();
let memoryCheckpoint: BatchCheckpoint | null = null;

const yieldToMain = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

export async function getArticleByIdFromDb(
  id: string
): Promise<ArticleSectionContent | undefined> {
  const mem = memoryArticles.get(id);
  if (mem) return mem;
  try {
    const db = await openDb();
    return await new Promise<ArticleSectionContent | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_ARTICLES, 'readonly');
      const req = tx.objectStore(STORE_ARTICLES).get(id);
      req.onsuccess = () => resolve((req.result as ArticleSectionContent | undefined) ?? undefined);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return memoryArticles.get(id);
  }
}

export async function getStartupArticlesSnapshot(maxSystemCached = 60): Promise<{
  articles: Map<string, ArticleSectionContent>;
  persistedIds: Set<string>;
  persistedBytes: number;
}> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_ARTICLES, 'readonly');
      const store = tx.objectStore(STORE_ARTICLES);
      const articles = new Map<string, ArticleSectionContent>();
      const persistedIds = new Set<string>();
      let persistedBytes = 0;
      let systemCached = 0;

      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) {
          resolve({ articles, persistedIds, persistedBytes });
          return;
        }
        const row = cursor.value as ArticleSectionContent;
        persistedIds.add(row.id);
        persistedBytes += row.byteSize || (row.htmlBody ? row.htmlBody.length : 6500);

        const isPriority =
          row.editSource === 'MANUAL_EDIT' ||
          Boolean(row.isUserCreated) ||
          Boolean(row.photo?.imagePath?.startsWith('data:'));

        if (isPriority) {
          articles.set(row.id, row);
        } else if (systemCached < maxSystemCached) {
          articles.set(row.id, row);
          systemCached++;
        }
        cursor.continue();
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    const articles = new Map<string, ArticleSectionContent>();
    const persistedIds = new Set<string>();
    let persistedBytes = 0;
    let systemCached = 0;
    for (const [id, row] of memoryArticles) {
      persistedIds.add(id);
      persistedBytes += row.byteSize || (row.htmlBody ? row.htmlBody.length : 6500);
      const isPriority =
        row.editSource === 'MANUAL_EDIT' ||
        Boolean(row.isUserCreated) ||
        Boolean(row.photo?.imagePath?.startsWith('data:'));
      if (isPriority || systemCached < maxSystemCached) {
        articles.set(id, row);
        if (!isPriority) systemCached++;
      }
    }
    return { articles, persistedIds, persistedBytes };
  }
}

export async function getAllGeneratedArticles(): Promise<Map<string, ArticleSectionContent>> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_ARTICLES, 'readonly');
      const store = tx.objectStore(STORE_ARTICLES);
      const req = store.getAll();
      req.onsuccess = () => {
        const map = new Map<string, ArticleSectionContent>();
        for (const row of req.result as ArticleSectionContent[]) {
          map.set(row.id, row);
        }
        resolve(map);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return new Map(memoryArticles);
  }
}

export async function saveSingleArticle(article: ArticleSectionContent): Promise<void> {
  return saveArticlesBatch([article]);
}

export async function saveArticlesBatch(articles: ArticleSectionContent[]): Promise<void> {
  if (articles.length === 0) return;
  try {
    const db = await openDb();
    const chunkSize = 400;
    for (let i = 0; i < articles.length; i += chunkSize) {
      const slice = articles.slice(i, i + chunkSize);
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_ARTICLES, 'readwrite');
        const store = tx.objectStore(STORE_ARTICLES);
        for (const a of slice) {
          store.put(a);
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      if (i + chunkSize < articles.length) {
        await yieldToMain();
      }
    }
  } catch {
    for (const a of articles) {
      memoryArticles.set(a.id, a);
    }
  }
}

export async function clearAllGeneratedArticles(): Promise<void> {
  memoryArticles.clear();
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_ARTICLES, STORE_META], 'readwrite');
      tx.objectStore(STORE_ARTICLES).clear();
      tx.objectStore(STORE_META).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    memoryCheckpoint = null;
  }
}

export async function saveArticleRevision(revision: ArticleRevision): Promise<void> {
  memoryRevisions.set(revision.revisionId, revision);
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_REVISIONS, 'readwrite');
      tx.objectStore(STORE_REVISIONS).put(revision);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // memory fallback
  }
}

export async function getArticleRevisions(articleId?: string): Promise<ArticleRevision[]> {
  try {
    const db = await openDb();
    const all: ArticleRevision[] = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_REVISIONS, 'readonly');
      const store = tx.objectStore(STORE_REVISIONS);
      const req = articleId ? store.index('objectId').getAll(articleId) : store.getAll();
      req.onsuccess = () => resolve(req.result as ArticleRevision[]);
      req.onerror = () => reject(req.error);
    });
    return all.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  } catch {
    const all = Array.from(memoryRevisions.values());
    const filtered = articleId ? all.filter((r) => r.objectId === articleId) : all;
    return filtered.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  }
}

export async function saveAuditRecord(record: ArticleAuditRecord): Promise<void> {
  memoryAuditRecords.set(record.articleId, record);
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_AUDIT_RECORDS, 'readwrite');
      tx.objectStore(STORE_AUDIT_RECORDS).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // memory fallback
  }
}

export async function getAllAuditRecords(): Promise<Map<string, ArticleAuditRecord>> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_AUDIT_RECORDS, 'readonly');
      const req = tx.objectStore(STORE_AUDIT_RECORDS).getAll();
      req.onsuccess = () => {
        const map = new Map<string, ArticleAuditRecord>();
        for (const r of req.result as ArticleAuditRecord[]) {
          map.set(r.articleId, r);
        }
        resolve(map);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return new Map(memoryAuditRecords);
  }
}

export async function appendAuditLog(entry: AuditLogEntry): Promise<void> {
  memoryAuditLogs.unshift(entry);
  if (memoryAuditLogs.length > 500) memoryAuditLogs.length = 500;
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_AUDIT_LOGS, 'readwrite');
      tx.objectStore(STORE_AUDIT_LOGS).put(entry);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // memory fallback
  }
}

export async function getAuditLogs(limit = 100): Promise<AuditLogEntry[]> {
  try {
    const db = await openDb();
    const all: AuditLogEntry[] = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_AUDIT_LOGS, 'readonly');
      const req = tx.objectStore(STORE_AUDIT_LOGS).getAll();
      req.onsuccess = () => resolve(req.result as AuditLogEntry[]);
      req.onerror = () => reject(req.error);
    });
    return all.sort((a, b) => b.timestamp.localeCompare(a.timestamp)).slice(0, limit);
  } catch {
    return memoryAuditLogs.slice(0, limit);
  }
}

// Custom Catalog CRUD
export async function getAllCustomCatalog(): Promise<ArticleCatalogItem[]> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_CUSTOM_CATALOG, 'readonly');
      const req = tx.objectStore(STORE_CUSTOM_CATALOG).getAll();
      req.onsuccess = () => resolve(req.result as ArticleCatalogItem[]);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return Array.from(memoryCustomCatalog.values());
  }
}

export async function saveCustomCatalogItem(item: ArticleCatalogItem): Promise<void> {
  memoryCustomCatalog.set(item.id, item);
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_CUSTOM_CATALOG, 'readwrite');
      tx.objectStore(STORE_CUSTOM_CATALOG).put(item);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // memory fallback
  }
}

// Custom Categories CRUD
export async function getAllCustomCategories(): Promise<CustomCategoryRecord[]> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_CUSTOM_CATEGORIES, 'readonly');
      const req = tx.objectStore(STORE_CUSTOM_CATEGORIES).getAll();
      req.onsuccess = () => resolve(req.result as CustomCategoryRecord[]);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return Array.from(memoryCustomCategories.values());
  }
}

export async function saveCustomCategory(cat: CustomCategoryRecord): Promise<void> {
  memoryCustomCategories.set(cat.id, cat);
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_CUSTOM_CATEGORIES, 'readwrite');
      tx.objectStore(STORE_CUSTOM_CATEGORIES).put(cat);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // memory fallback
  }
}

export async function deleteCustomCategory(id: number): Promise<void> {
  memoryCustomCategories.delete(id);
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_CUSTOM_CATEGORIES, 'readwrite');
      tx.objectStore(STORE_CUSTOM_CATEGORIES).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // memory fallback
  }
}

// Deduplicated Image Store CRUD
export async function getAllStoredImages(): Promise<StoredImageAsset[]> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_IMAGES, 'readonly');
      const req = tx.objectStore(STORE_IMAGES).getAll();
      req.onsuccess = () => resolve(req.result as StoredImageAsset[]);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return Array.from(memoryStoredImages.values());
  }
}

export async function saveStoredImageWithDedup(
  asset: StoredImageAsset,
  articleId: string
): Promise<{ asset: StoredImageAsset; deduplicated: boolean }> {
  const existingAll = await getAllStoredImages();
  const existing = existingAll.find((i) => i.hash === asset.hash);
  const finalAsset: StoredImageAsset = existing
    ? {
        ...existing,
        linkedArticleIds: Array.from(new Set([...existing.linkedArticleIds, articleId])),
      }
    : {
        ...asset,
        linkedArticleIds: Array.from(new Set([...asset.linkedArticleIds, articleId])),
      };

  memoryStoredImages.set(finalAsset.hash, finalAsset);
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_IMAGES, 'readwrite');
      tx.objectStore(STORE_IMAGES).put(finalAsset);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // memory fallback
  }

  return { asset: finalAsset, deduplicated: Boolean(existing) };
}

export function buildCheckpointFromArticles(
  articlesOrIds: Map<string, ArticleSectionContent> | Set<string>,
  failedIds: { id: string; reason: string }[] = [],
  status: BatchCheckpoint['status'] = 'paused',
  lastBatchNumber?: number
): BatchCheckpoint {
  const completedSet =
    articlesOrIds instanceof Set ? articlesOrIds : new Set(articlesOrIds.keys());
  const completedIds = Array.from(completedSet).sort();

  const completedCategoryIds = CATEGORIES.filter((cat) => {
    const catItems = CATEGORY_STATS.get(cat.id)?.items ?? [];
    return catItems.length > 0 && catItems.every((item) => completedSet.has(item.id));
  }).map((c) => c.id);

  const highestBatch =
    lastBatchNumber ??
    completedIds.reduce((max, id) => {
      const b = ARTICLE_BY_ID.get(id)?.batchNumber ?? 1;
      return b > max ? b : max;
    }, 0);

  const finalStatus: BatchCheckpoint['status'] =
    completedIds.length >= ARTICLE_CATALOG.length ? 'completed' : status;

  const uniqueImageCount = new Set([
    ...Object.keys(PHOTO_ASSET_INFO),
    ...CATEGORIES.map((c) => c.localImage),
  ]).size;

  return {
    totalArticles: Math.max(ARTICLE_CATALOG.length, completedIds.length),
    completedIds,
    failedIds,
    downloadedImagesCount: uniqueImageCount,
    completedCategoryIds,
    lastBatchNumber: highestBatch,
    status: finalStatus,
    updatedAt: new Date().toISOString(),
  };
}

export async function loadCheckpoint(): Promise<BatchCheckpoint | null> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_META, 'readonly');
      const req = tx.objectStore(STORE_META).get('checkpoint');
      req.onsuccess = () => resolve(req.result?.value ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return memoryCheckpoint;
  }
}

export async function saveCheckpoint(checkpoint: BatchCheckpoint): Promise<void> {
  memoryCheckpoint = checkpoint;
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_META, 'readwrite');
      tx.objectStore(STORE_META).put({ key: 'checkpoint', value: checkpoint });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // memory fallback
  }
}

export async function initializeLibraryStorage(
  seedMode: 'all' | 'batch1' = 'batch1'
): Promise<{
  articles: Map<string, ArticleSectionContent>;
  persistedIds: Set<string>;
  persistedBytes: number;
  checkpoint: BatchCheckpoint;
}> {
  let liteCompacted = false;
  try {
    liteCompacted = localStorage.getItem(UPGRADE_FLAG_KEY) === '1';
  } catch {
    liteCompacted = false;
  }

  // On 4GB RAM Android upgrade from v2.3.0, prune heavy unedited SYSTEM articles from IndexedDB
  // while preserving all MANUAL_EDIT, user-created, custom-photo, and Batch 1 articles.
  if (!liteCompacted && seedMode === 'batch1') {
    try {
      const db = await openDb();
      const batch1Ids = new Set(
        (CATEGORY_STATS.get(1)?.items ?? ARTICLE_CATALOG.slice(0, 30)).map((i) => i.id)
      );
      const staleIds = await new Promise<string[]>((resolve, reject) => {
        const tx = db.transaction(STORE_ARTICLES, 'readonly');
        const store = tx.objectStore(STORE_ARTICLES);
        const idsToRemove: string[] = [];
        const req = store.openCursor();
        req.onsuccess = () => {
          const cursor = req.result;
          if (!cursor) {
            resolve(idsToRemove);
            return;
          }
          const row = cursor.value as ArticleSectionContent;
          const isCustom =
            row.editSource === 'MANUAL_EDIT' ||
            Boolean(row.isUserCreated) ||
            Boolean(row.photo?.imagePath?.startsWith('data:')) ||
            batch1Ids.has(row.id);
          if (!isCustom) {
            idsToRemove.push(row.id);
          }
          cursor.continue();
        };
        req.onerror = () => reject(req.error);
      });

      if (staleIds.length > 500) {
        const chunkSize = 400;
        for (let i = 0; i < staleIds.length; i += chunkSize) {
          const slice = staleIds.slice(i, i + chunkSize);
          await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(STORE_ARTICLES, 'readwrite');
            const store = tx.objectStore(STORE_ARTICLES);
            for (const id of slice) store.delete(id);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
          });
          await yieldToMain();
        }
      }
      try {
        localStorage.setItem(UPGRADE_FLAG_KEY, '1');
      } catch {
        // ignore
      }
    } catch {
      // ignore cursor failure
    }
  }

  let { articles, persistedIds, persistedBytes } = await getStartupArticlesSnapshot(60);
  let checkpoint = await loadCheckpoint();

  const needsSeed = persistedIds.size === 0;
  const needsFullBatchUpgrade = seedMode === 'all' && persistedIds.size < ARTICLE_CATALOG.length;

  if (needsSeed || needsFullBatchUpgrade) {
    const seedItems =
      seedMode === 'batch1'
        ? CATEGORY_STATS.get(1)?.items ?? ARTICLE_CATALOG.slice(0, 30)
        : ARTICLE_CATALOG;

    const toSave: ArticleSectionContent[] = [];
    const nextMap = new Map<string, ArticleSectionContent>(articles);
    const nextIds = new Set<string>(persistedIds);
    let nextBytes = persistedBytes;

    for (const item of seedItems) {
      const existing = articles.get(item.id);
      if (existing && (existing.editSource === 'MANUAL_EDIT' || existing.photo?.imagePath?.startsWith('data:'))) {
        continue;
      }
      if (seedMode === 'all' && persistedIds.has(item.id)) continue;
      const compiled = compileArticleContent(
        item,
        seedMode === 'batch1' ? 'preloaded' : 'offline-engine',
        { skipHtmlBody: seedMode === 'all' }
      );
      if (!nextIds.has(compiled.id)) {
        nextIds.add(compiled.id);
        nextBytes += compiled.byteSize;
      }
      if (seedMode === 'batch1' || nextMap.size < 60) {
        nextMap.set(compiled.id, compiled);
      }
      toSave.push(compiled);
    }

    if (toSave.length > 0) {
      await saveArticlesBatch(toSave);
    }
    articles = nextMap;
    persistedIds = nextIds;
    persistedBytes = nextBytes;
    checkpoint = buildCheckpointFromArticles(
      persistedIds,
      [],
      seedMode === 'batch1' ? 'paused' : 'completed',
      seedMode === 'batch1' ? 1 : CATEGORIES.length
    );
    await saveCheckpoint(checkpoint);
    try {
      localStorage.setItem(UPGRADE_FLAG_KEY, '1');
    } catch {
      // ignore
    }
  } else {
    checkpoint = buildCheckpointFromArticles(persistedIds, checkpoint?.failedIds ?? [], 'paused');
    await saveCheckpoint(checkpoint);
  }

  return { articles, persistedIds, persistedBytes, checkpoint };
}

export function loadAppSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) {
      const legacyTheme = localStorage.getItem('osi_theme');
      return {
        ...DEFAULT_APP_SETTINGS,
        theme: legacyTheme === 'dark' ? 'dark' : 'light',
      };
    }
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    const merged: AppSettings = { ...DEFAULT_APP_SETTINGS, ...parsed };
    const bmMigrated = localStorage.getItem('osi_bm_google_v1') === '1';
    if (!bmMigrated && Array.isArray(merged.browserBookmarks)) {
      const hasGoogle = merged.browserBookmarks.some((b) =>
        b.url.toLowerCase().includes('google.com')
      );
      const hasDdg = merged.browserBookmarks.some((b) =>
        b.url.toLowerCase().includes('duckduckgo.com')
      );
      const additions: { title: string; url: string }[] = [];
      if (!hasGoogle) additions.push({ title: 'Google', url: 'https://www.google.com' });
      if (!hasDdg) additions.push({ title: 'DuckDuckGo', url: 'https://html.duckduckgo.com/html/' });
      if (additions.length > 0) {
        merged.browserBookmarks = [...additions, ...merged.browserBookmarks];
      }
      localStorage.setItem('osi_bm_google_v1', '1');
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(merged));
    }
    return merged;
  } catch {
    return { ...DEFAULT_APP_SETTINGS };
  }
}

export function saveAppSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    localStorage.setItem('osi_theme', settings.theme === 'dark' ? 'dark' : 'light');
  } catch {
    // ignore storage failure
  }
}

export function loadTabsSession(): { tabs: BrowserTab[]; activeTabId: string } | null {
  try {
    const raw = localStorage.getItem(TABS_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed?.tabs) || parsed.tabs.length === 0) return null;
    return {
      tabs: parsed.tabs,
      activeTabId: String(parsed.activeTabId || parsed.tabs[0].tabId),
    };
  } catch {
    return null;
  }
}

export function saveTabsSession(tabs: BrowserTab[], activeTabId: string): void {
  try {
    localStorage.setItem(
      TABS_SESSION_KEY,
      JSON.stringify({ tabs: tabs.slice(0, 24), activeTabId })
    );
  } catch {
    // ignore
  }
}

export function calculateStorageReport(
  articles: Map<string, ArticleSectionContent>,
  storedImages: StoredImageAsset[] = [],
  customCatalog: ArticleCatalogItem[] = [],
  revisions: ArticleRevision[] = [],
  auditRecordsCount = 0,
  persistedCountOverride?: number,
  persistedBytesOverride?: number
): StorageReport {
  let ramBytes = 0;
  for (const a of articles.values()) {
    ramBytes += a.byteSize || (a.htmlBody ? a.htmlBody.length : 6500);
  }

  const effectiveArticleCount =
    persistedCountOverride !== undefined && persistedCountOverride > articles.size
      ? persistedCountOverride
      : articles.size;
  const articlesHtmlBytes =
    persistedBytesOverride !== undefined && persistedBytesOverride > ramBytes
      ? persistedBytesOverride
      : ramBytes;

  const staticCatalogBytes = ARTICLE_CATALOG.length * 420;
  const customCatalogBytes =
    customCatalog.length > 0 ? new TextEncoder().encode(JSON.stringify(customCatalog)).length : 0;
  const catalogJsonBytes = staticCatalogBytes + customCatalogBytes;

  const svgPlateCount = CATEGORIES.filter((c) => c.localImage.endsWith('.svg')).length;
  const photoAssetCount = Object.keys(PHOTO_ASSET_INFO).length;
  const localImagesBytes = photoAssetCount * 900 * 1024 + svgPlateCount * 4500;

  let storedImagesBytes = 0;
  let thumbnailsBytes = 0;
  let duplicateImagesSavedBytes = 0;
  for (const img of storedImages) {
    storedImagesBytes += img.byteSize;
    thumbnailsBytes += img.thumbnailByteSize;
    if (img.linkedArticleIds.length > 1) {
      duplicateImagesSavedBytes += img.byteSize * (img.linkedArticleIds.length - 1);
    }
  }

  const searchIndexBytes = (ARTICLE_CATALOG.length + customCatalog.length) * 320;
  const metadataBytes = revisions.length * 2400 + auditRecordsCount * 220;
  const appAssetsBytes = 420 * 1024;
  const totalBytes =
    articlesHtmlBytes +
    catalogJsonBytes +
    localImagesBytes +
    storedImagesBytes +
    thumbnailsBytes +
    searchIndexBytes +
    metadataBytes +
    appAssetsBytes;

  const totalCatalogCount = ARTICLE_CATALOG.length + customCatalog.length;
  const avgArticleBytes =
    effectiveArticleCount > 0 ? Math.round(articlesHtmlBytes / effectiveArticleCount) : 8000;
  const estimatedFullBytes =
    avgArticleBytes * totalCatalogCount +
    catalogJsonBytes +
    localImagesBytes +
    storedImagesBytes +
    thumbnailsBytes +
    searchIndexBytes +
    metadataBytes +
    appAssetsBytes;

  return {
    totalBytes,
    maxBytes: MAX_8GB_BYTES,
    percentUsed: (totalBytes / MAX_8GB_BYTES) * 100,
    articlesHtmlBytes,
    catalogJsonBytes,
    localImagesBytes,
    storedImagesBytes,
    thumbnailsBytes,
    searchIndexBytes,
    metadataBytes,
    duplicateImagesSavedBytes,
    appAssetsBytes,
    articleCountGenerated: effectiveArticleCount,
    estimatedFullBytes,
  };
}

export function buildFullBackupBundle(params: {
  articles: Map<string, ArticleSectionContent>;
  checkpoint: BatchCheckpoint;
  customCatalog: ArticleCatalogItem[];
  customCategories: CustomCategoryRecord[];
  revisions: ArticleRevision[];
  auditRecords: Map<string, ArticleAuditRecord>;
  storedImages: StoredImageAsset[];
}): DatabaseBackupBundle {
  return {
    app: 'OFFLINE SURVIVAL INTERNET',
    schemaVersion: APP_INFO.dbSchemaVersion ?? 3,
    appVersion: APP_INFO.version,
    exportedAt: new Date().toISOString(),
    checkpoint: params.checkpoint,
    articles: Array.from(params.articles.values()),
    customCatalog: params.customCatalog,
    customCategories: params.customCategories,
    revisions: params.revisions,
    auditRecords: Array.from(params.auditRecords.values()),
    storedImages: params.storedImages,
  };
}

export function validateDatabaseBackupBundle(raw: unknown): {
  valid: boolean;
  reason?: string;
  bundle?: DatabaseBackupBundle;
  stats?: {
    articlesCount: number;
    customCatalogCount: number;
    customCategoriesCount: number;
    revisionsCount: number;
    imagesCount: number;
    schemaVersion: number;
  };
} {
  if (!raw || typeof raw !== 'object') {
    return { valid: false, reason: 'Berkas JSON kosong atau bukan objek valid.' };
  }
  const obj = raw as Record<string, unknown>;
  if (!Array.isArray(obj.articles) || !obj.checkpoint || typeof obj.checkpoint !== 'object') {
    return {
      valid: false,
      reason: 'Struktur cadangan tidak valid: array "articles" dan objek "checkpoint" wajib ada.',
    };
  }

  const schemaVersion = typeof obj.schemaVersion === 'number' ? obj.schemaVersion : 1;
  if (schemaVersion > (APP_INFO.dbSchemaVersion ?? 3) + 2) {
    return {
      valid: false,
      reason: `Versi skema cadangan (v${schemaVersion}) lebih baru daripada versi aplikasi saat ini (v${APP_INFO.dbSchemaVersion ?? 3}). Perbarui aplikasi terlebih dahulu.`,
    };
  }

  const articles = obj.articles as ArticleSectionContent[];
  const invalidArticles = articles.filter((a) => !a?.id || !a?.title);
  if (invalidArticles.length > 0) {
    return {
      valid: false,
      reason: `${invalidArticles.length} entri artikel pada cadangan tidak memiliki ID atau judul yang sah.`,
    };
  }

  const bundle: DatabaseBackupBundle = {
    app: typeof obj.app === 'string' ? obj.app : 'OFFLINE SURVIVAL INTERNET',
    schemaVersion,
    appVersion: typeof obj.appVersion === 'string' ? obj.appVersion : '1.0.0',
    exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
    checkpoint: obj.checkpoint as BatchCheckpoint,
    articles,
    customCatalog: Array.isArray(obj.customCatalog) ? (obj.customCatalog as ArticleCatalogItem[]) : [],
    customCategories: Array.isArray(obj.customCategories)
      ? (obj.customCategories as CustomCategoryRecord[])
      : [],
    revisions: Array.isArray(obj.revisions) ? (obj.revisions as ArticleRevision[]) : [],
    auditRecords: Array.isArray(obj.auditRecords)
      ? (obj.auditRecords as ArticleAuditRecord[])
      : [],
    storedImages: Array.isArray(obj.storedImages) ? (obj.storedImages as StoredImageAsset[]) : [],
  };

  return {
    valid: true,
    bundle,
    stats: {
      articlesCount: bundle.articles.length,
      customCatalogCount: bundle.customCatalog?.length ?? 0,
      customCategoriesCount: bundle.customCategories?.length ?? 0,
      revisionsCount: bundle.revisions?.length ?? 0,
      imagesCount: bundle.storedImages?.length ?? 0,
      schemaVersion,
    },
  };
}

export async function restoreFullDatabaseBundle(bundle: DatabaseBackupBundle): Promise<void> {
  // Replace stores safely ONLY after validation has already passed
  await clearAllGeneratedArticles();
  await saveArticlesBatch(bundle.articles);

  for (const item of bundle.customCatalog ?? []) {
    await saveCustomCatalogItem(item);
  }
  for (const cat of bundle.customCategories ?? []) {
    await saveCustomCategory(cat);
  }
  for (const rev of bundle.revisions ?? []) {
    await saveArticleRevision(rev);
  }
  for (const rec of bundle.auditRecords ?? []) {
    await saveAuditRecord(rec);
  }
  for (const img of bundle.storedImages ?? []) {
    memoryStoredImages.set(img.hash, img);
    try {
      const db = await openDb();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_IMAGES, 'readwrite');
        tx.objectStore(STORE_IMAGES).put(img);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      // memory fallback
    }
  }
}
