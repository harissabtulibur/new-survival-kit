import { DetailedImageType, StoredImageAsset } from '../types/survival';

export async function computeTextSha256(input: string): Promise<string> {
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const bytes = new TextEncoder().encode(input);
      const digest = await crypto.subtle.digest('SHA-256', bytes);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // fallback hash below
  }
  let h1 = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h1 ^= input.charCodeAt(i);
    h1 = Math.imul(h1, 0x01000193);
  }
  return `fnv-${(h1 >>> 0).toString(16).padStart(8, '0')}-${input.length}`;
}

function estimateDataUrlBytes(dataUrl: string): number {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx === -1) return dataUrl.length;
  const b64 = dataUrl.slice(commaIdx + 1);
  return Math.floor((b64.length * 3) / 4);
}

export interface CompressedImagePair {
  dataUrl: string;
  thumbnailDataUrl: string;
  byteSize: number;
  thumbnailByteSize: number;
  width: number;
  height: number;
  hash: string;
}

export async function processImageSourceToWebp(
  srcUrlOrData: string
): Promise<CompressedImagePair> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = async () => {
      try {
        const maxDim = 1024;
        let width = img.naturalWidth || img.width || 800;
        let height = img.naturalHeight || img.height || 600;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.max(1, Math.round(width * ratio));
          height = Math.max(1, Math.round(height * ratio));
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas 2D context tidak tersedia'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/webp', 0.82);

        // Thumbnail max 280px
        const thumbMax = 280;
        const tRatio = Math.min(1, thumbMax / Math.max(width, height));
        const tw = Math.max(1, Math.round(width * tRatio));
        const th = Math.max(1, Math.round(height * tRatio));
        const tCanvas = document.createElement('canvas');
        tCanvas.width = tw;
        tCanvas.height = th;
        const tCtx = tCanvas.getContext('2d');
        if (tCtx) {
          tCtx.drawImage(canvas, 0, 0, tw, th);
        }
        const thumbnailDataUrl = tCtx ? tCanvas.toDataURL('image/webp', 0.72) : dataUrl;

        const hash = await computeTextSha256(dataUrl);
        resolve({
          dataUrl,
          thumbnailDataUrl,
          byteSize: estimateDataUrlBytes(dataUrl),
          thumbnailByteSize: estimateDataUrlBytes(thumbnailDataUrl),
          width,
          height,
          hash,
        });
      } catch (err) {
        reject(err instanceof Error ? err : new Error('Gagal mengompres gambar ke WebP'));
      }
    };
    img.onerror = () =>
      reject(
        new Error(
          'Sumber gambar memblokir akses lintas-domain (CORS/hotlink) atau URL bukan file gambar valid.'
        )
      );
    img.src = srcUrlOrData;
  });
}

export async function compressFileToWebpWithThumbnail(
  file: File
): Promise<CompressedImagePair> {
  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Gagal membaca file gambar lokal'));
    reader.readAsDataURL(file);
  });
  return processImageSourceToWebp(rawDataUrl);
}

export function buildRelevantImageFilename(
  articleId: string,
  title: string,
  latinName?: string
): string {
  const cleanPart = (val: string) =>
    val
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

  const idSlug = cleanPart(articleId) || 'artikel';
  let titleSlug = cleanPart(title);
  if (latinName) {
    const latinSlug = cleanPart(latinName);
    if (latinSlug && !titleSlug.includes(latinSlug)) {
      titleSlug = `${titleSlug}-${latinSlug}`;
    }
  }
  const trimmedTitle = titleSlug.slice(0, 56).replace(/-+$/g, '') || 'ilustrasi';
  return `${idSlug}-${trimmedTitle}.webp`;
}

export interface WebImageCandidate {
  title: string;
  imageUrl: string;
  sourceUrl: string;
  sourceName: string;
  snippet: string;
}

export async function searchOnlineImagesForArticle(
  query: string,
  limit = 12
): Promise<WebImageCandidate[]> {
  const q = query.trim();
  if (!q) return [];

  const results: WebImageCandidate[] = [];
  const seen = new Set<string>();

  const addHit = (hit: WebImageCandidate) => {
    if (!hit.imageUrl || !/^https?:\/\//i.test(hit.imageUrl) || seen.has(hit.imageUrl)) return;
    seen.add(hit.imageUrl);
    results.push(hit);
  };

  const [wikiIdRes, wikiEnRes, commonsRes] = await Promise.allSettled([
    fetch(
      `https://id.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${encodeURIComponent(
        q
      )}&gsrlimit=6&prop=pageimages|info|extracts&inprop=url&piprop=thumbnail&pithumbsize=640&exintro=1&explaintext=1&exchars=120`
    ),
    fetch(
      `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${encodeURIComponent(
        q
      )}&gsrlimit=6&prop=pageimages|info|extracts&inprop=url&piprop=thumbnail&pithumbsize=640&exintro=1&explaintext=1&exchars=120`
    ),
    fetch(
      `https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
        q
      )}&gsrlimit=8&prop=imageinfo&iiprop=url|mime&iiurlwidth=640`
    ),
  ]);

  for (const [res, sourceName] of [
    [wikiIdRes, 'Wikipedia Indonesia'],
    [wikiEnRes, 'Wikipedia English'],
  ] as const) {
    if (res.status === 'fulfilled' && res.value.ok) {
      try {
        const data = (await res.value.json()) as {
          query?: {
            pages?: Record<
              string,
              {
                title?: string;
                fullurl?: string;
                extract?: string;
                thumbnail?: { source?: string };
              }
            >;
          };
        };
        for (const p of Object.values(data.query?.pages ?? {})) {
          if (!p.thumbnail?.source || !p.fullurl) continue;
          addHit({
            title: p.title || q,
            imageUrl: p.thumbnail.source,
            sourceUrl: p.fullurl,
            sourceName,
            snippet: p.extract || `Foto referensi ${sourceName}`,
          });
        }
      } catch {
        // ignore JSON parse errors
      }
    }
  }

  if (commonsRes.status === 'fulfilled' && commonsRes.value.ok) {
    try {
      const data = (await commonsRes.value.json()) as {
        query?: {
          pages?: Record<
            string,
            {
              title?: string;
              imageinfo?: Array<{
                thumburl?: string;
                url?: string;
                descriptionurl?: string;
                mime?: string;
              }>;
            }
          >;
        };
      };
      for (const p of Object.values(data.query?.pages ?? {})) {
        const info = p.imageinfo?.[0];
        const mime = (info?.mime || '').toLowerCase();
        if (!mime.startsWith('image/')) continue;
        const imgUrl = info?.thumburl || info?.url || '';
        const srcUrl = info?.descriptionurl || info?.url || imgUrl;
        if (!imgUrl) continue;
        addHit({
          title: (p.title || q).replace(/^File:/i, ''),
          imageUrl: imgUrl,
          sourceUrl: srcUrl,
          sourceName: 'Wikimedia Commons',
          snippet: 'Media referensi Wikimedia Commons.',
        });
      }
    } catch {
      // ignore JSON parse errors
    }
  }

  return results.slice(0, limit);
}

async function fetchImageViaLocalProxy(cleanUrl: string): Promise<string | null> {
  try {
    const resp = await fetch(`/api/fetch-image?url=${encodeURIComponent(cleanUrl)}`);
    const ct = resp.headers.get('content-type') || '';
    if (resp.ok && ct.includes('application/json')) {
      const data = (await resp.json()) as { ok?: boolean; dataUrl?: string };
      if (data?.ok && typeof data.dataUrl === 'string' && data.dataUrl.startsWith('data:')) {
        return data.dataUrl;
      }
    }
  } catch {
    // fallback to browser-proxy binary fetch below
  }

  try {
    const proxyResp = await fetch(`/api/browser-proxy?url=${encodeURIComponent(cleanUrl)}`);
    if (proxyResp.ok) {
      const ct = (proxyResp.headers.get('content-type') || '').toLowerCase();
      if (ct.startsWith('image/') || ct === 'application/octet-stream') {
        const blob = await proxyResp.blob();
        return URL.createObjectURL(blob);
      }
    }
  } catch {
    // ignore
  }
  return null;
}

export async function downloadAndCompressImageUrl(
  imageUrl: string,
  appMode: 'online' | 'offline'
): Promise<{ ok: true; result: CompressedImagePair } | { ok: false; reason: string }> {
  if (appMode === 'offline') {
    return {
      ok: false,
      reason:
        'Mode Offline sedang aktif. Aktifkan Mode Online terlebih dahulu untuk mengunduh gambar dari internet.',
    };
  }
  const cleanUrl = imageUrl.trim();
  if (!/^https?:\/\//i.test(cleanUrl)) {
    return {
      ok: false,
      reason: 'URL gambar harus diawali http:// atau https://',
    };
  }

  // 1. Coba melalui proxy internal (/api/fetch-image & /api/browser-proxy) terlebih dahulu
  //    agar terbebas dari blokir CORS/hotlink/ERR_BLOCKED_BY_RESPONSE.
  const proxySrc = await fetchImageViaLocalProxy(cleanUrl);
  if (proxySrc) {
    const isBlobUrl = proxySrc.startsWith('blob:');
    try {
      const processed = await processImageSourceToWebp(proxySrc);
      return { ok: true, result: processed };
    } catch {
      // continue to direct CORS fetch fallback below
    } finally {
      if (isBlobUrl) URL.revokeObjectURL(proxySrc);
    }
  }

  // 2. Fallback: direct CORS fetch (Wikimedia/Wikipedia mendukung origin=*)
  try {
    const resp = await fetch(cleanUrl, { mode: 'cors' });
    if (!resp.ok) {
      return {
        ok: false,
        reason: `Server sumber menolak pengunduhan (HTTP ${resp.status}). Coba pilih gambar lain atau unggah dari perangkat.`,
      };
    }
    const contentType = resp.headers.get('content-type') || '';
    if (contentType && !contentType.startsWith('image/')) {
      return {
        ok: false,
        reason: `URL mengembalikan tipe "${contentType}", bukan file gambar langsung (JPEG/PNG/WebP).`,
      };
    }
    const blob = await resp.blob();
    const objectUrl = URL.createObjectURL(blob);
    try {
      const processed = await processImageSourceToWebp(objectUrl);
      return { ok: true, result: processed };
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } catch {
    return {
      ok: false,
      reason:
        'Situs sumber membatasi pengunduhan langsung. Gunakan pencarian gambar terintegrasi atau unggah gambar lokal.',
    };
  }
}

export function triggerWebpFileDownload(dataUrl: string, filename: string): void {
  if (!dataUrl || typeof document === 'undefined') return;
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename.endsWith('.webp') ? filename : `${filename}.webp`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function buildStoredImageAsset(params: {
  pair: CompressedImagePair;
  filename: string;
  articleId: string;
  sourceName: string;
  sourceUrl: string;
  license: string;
  creator: string;
  imageType: DetailedImageType;
}): StoredImageAsset {
  return {
    hash: params.pair.hash,
    filename: params.filename,
    mimeType: 'image/webp',
    dataUrl: params.pair.dataUrl,
    thumbnailDataUrl: params.pair.thumbnailDataUrl,
    byteSize: params.pair.byteSize,
    thumbnailByteSize: params.pair.thumbnailByteSize,
    width: params.pair.width,
    height: params.pair.height,
    sourceName: params.sourceName,
    sourceUrl: params.sourceUrl,
    license: params.license,
    creator: params.creator,
    imageType: params.imageType,
    linkedArticleIds: [params.articleId],
    createdAt: new Date().toISOString(),
  };
}

export function buildArticleImageSearchKeyword(title: string): string {
  return title
    .replace(/\s*\((Artikel Induk|Ikhtisar|Daftar)[^)]*\)/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildGoogleImagesSearchUrl(query: string): string {
  return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query.trim())}`;
}

export function buildWikimediaCommonsSearchUrl(query: string): string {
  return `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(query.trim())}&title=Special:MediaSearch&type=image`;
}
