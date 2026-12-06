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

  try {
    const resp = await fetch(cleanUrl, { mode: 'cors' });
    if (!resp.ok) {
      return {
        ok: false,
        reason: `Server sumber menolak pengunduhan (HTTP ${resp.status}). Buka halaman sumber dan simpan gambar secara manual lalu unggah dari perangkat.`,
      };
    }
    const contentType = resp.headers.get('content-type') || '';
    if (contentType && !contentType.startsWith('image/')) {
      return {
        ok: false,
        reason: `URL mengembalikan tipe "${contentType}", bukan file gambar langsung (JPEG/PNG/WebP). Salin URL gambar langsung atau unduh manual.`,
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
        'Situs sumber membatasi pengunduhan langsung (CORS / proteksi hotlink). Gunakan tombol "Buka Halaman Sumber", simpan gambar ke perangkat Anda, lalu unggah via tombol Unggah Foto Lokal.',
    };
  }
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

export function buildGoogleImagesSearchUrl(query: string): string {
  return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query.trim())}`;
}

export function buildWikimediaCommonsSearchUrl(query: string): string {
  return `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(query.trim())}&title=Special:MediaSearch&type=image`;
}
