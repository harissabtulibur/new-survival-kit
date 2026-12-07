import dns from 'node:dns/promises';
import express from 'express';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const MAX_PROXY_BYTES = 8 * 1024 * 1024;
const FETCH_TIMEOUT_MS = 12000;

function isPrivateOrBlockedIp(ip: string): boolean {
  const clean = ip.replace(/^::ffff:/i, '');
  if (net.isIPv4(clean)) {
    const parts = clean.split('.').map(Number);
    if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return true;
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a >= 224) return true;
    return false;
  }
  if (net.isIPv6(clean)) {
    const low = clean.toLowerCase();
    if (low === '::1' || low === '::' || low.startsWith('fe80:') || low.startsWith('fc') || low.startsWith('fd')) {
      return true;
    }
    return false;
  }
  return true;
}

async function assertSafePublicHttpUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('Format URL tidak valid.');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Hanya protokol http:// dan https:// yang diizinkan.');
  }
  const host = parsed.hostname.toLowerCase();
  if (
    !host ||
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    throw new Error('Host lokal/internal diblokir demi keamanan.');
  }
  if (net.isIP(host)) {
    if (isPrivateOrBlockedIp(host)) {
      throw new Error('Alamat IP privat atau loopback diblokir.');
    }
    return parsed;
  }
  const resolved = await dns.lookup(host, { all: true }).catch(() => []);
  if (resolved.length === 0) {
    throw new Error(`Nama domain "${host}" tidak dapat diresolusi.`);
  }
  for (const entry of resolved) {
    if (isPrivateOrBlockedIp(entry.address)) {
      throw new Error('Domain mengarah ke alamat jaringan privat/lokal.');
    }
  }
  return parsed;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHttpHref(href: string): string {
  try {
    const u = new URL(href);
    if (u.protocol === 'http:' || u.protocol === 'https:') return u.toString();
  } catch {
    // ignore invalid
  }
  return '#';
}

interface WebSearchHit {
  title: string;
  url: string;
  snippet: string;
  source: string;
  thumbnailUrl?: string;
}

async function fetchLiveSearchResults(query: string, isImages = false): Promise<WebSearchHit[]> {
  const results: WebSearchHit[] = [];
  const seen = new Set<string>();

  if (isImages) {
    const [wikiImgRes, commonsRes] = await Promise.allSettled([
      fetch(
        `https://id.wikipedia.org/w/api.php?action=query&format=json&generator=search&gsrsearch=${encodeURIComponent(
          query
        )}&gsrlimit=12&prop=pageimages|info|extracts&inprop=url&piprop=thumbnail&pithumbsize=480&exintro=1&explaintext=1&exchars=140`,
        {
          signal: AbortSignal.timeout(7000),
          headers: { 'User-Agent': 'UniversalOfflineEncyclopedia/2.3 (local-browser-proxy)' },
        }
      ),
      fetch(
        `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
          query
        )}&gsrlimit=12&prop=imageinfo&iiprop=url|mime&iiurlwidth=480`,
        {
          signal: AbortSignal.timeout(7000),
          headers: { 'User-Agent': 'UniversalOfflineEncyclopedia/2.3 (local-browser-proxy)' },
        }
      ),
    ]);

    if (wikiImgRes.status === 'fulfilled' && wikiImgRes.value.ok) {
      try {
        const data = (await wikiImgRes.value.json()) as {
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
        const pages = Object.values(data.query?.pages ?? {});
        for (const p of pages) {
          const thumb = p.thumbnail?.source ? sanitizeHttpHref(p.thumbnail.source) : '';
          const pageUrl = p.fullurl ? sanitizeHttpHref(p.fullurl) : '#';
          if (thumb && thumb !== '#' && pageUrl !== '#' && !seen.has(thumb)) {
            seen.add(thumb);
            results.push({
              title: p.title || query,
              url: pageUrl,
              snippet: p.extract || 'Foto referensi ensiklopedia Wikipedia.',
              source: 'Wikipedia Indonesia',
              thumbnailUrl: thumb,
            });
          }
        }
      } catch {
        // ignore parse errors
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
        const pages = Object.values(data.query?.pages ?? {});
        for (const p of pages) {
          const info = p.imageinfo?.[0];
          const mime = (info?.mime || '').toLowerCase();
          if (!mime.startsWith('image/')) continue;
          const thumb = sanitizeHttpHref(info?.thumburl || info?.url || '');
          const descUrl = sanitizeHttpHref(info?.descriptionurl || info?.url || '');
          if (thumb !== '#' && descUrl !== '#' && !seen.has(thumb)) {
            seen.add(thumb);
            results.push({
              title: (p.title || query).replace(/^File:/i, ''),
              url: descUrl,
              snippet: 'Berkas gambar berlisensi Wikimedia Commons.',
              source: 'Wikimedia Commons',
              thumbnailUrl: thumb,
            });
          }
        }
      } catch {
        // ignore parse errors
      }
    }

    return results;
  }

  const [ddgRes, wikiIdRes, wikiEnRes] = await Promise.allSettled([
    fetch(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`, {
      signal: AbortSignal.timeout(8000),
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        'Accept-Language': 'id-ID,id;q=0.9,en;q=0.8',
      },
    }),
    fetch(
      `https://id.wikipedia.org/w/api.php?action=opensearch&format=json&limit=4&search=${encodeURIComponent(query)}`,
      {
        signal: AbortSignal.timeout(6000),
        headers: {
          'User-Agent': 'UniversalOfflineEncyclopedia/2.3 (local-browser-proxy)',
        },
      }
    ),
    fetch(
      `https://en.wikipedia.org/w/api.php?action=opensearch&format=json&limit=3&search=${encodeURIComponent(query)}`,
      {
        signal: AbortSignal.timeout(6000),
        headers: {
          'User-Agent': 'UniversalOfflineEncyclopedia/2.3 (local-browser-proxy)',
        },
      }
    ),
  ]);

  for (const [res, label] of [
    [wikiIdRes, 'Wikipedia Indonesia'],
    [wikiEnRes, 'Wikipedia English'],
  ] as const) {
    if (res.status === 'fulfilled' && res.value.ok) {
      try {
        const json = (await res.value.json()) as [string, string[], string[], string[]];
        const titles = json[1] ?? [];
        const descs = json[2] ?? [];
        const urls = json[3] ?? [];
        for (let i = 0; i < titles.length; i++) {
          const u = sanitizeHttpHref(urls[i] ?? '');
          if (u !== '#' && !seen.has(u)) {
            seen.add(u);
            results.push({
              title: titles[i],
              url: u,
              snippet: descs[i] || `Artikel ensiklopedia ${label}.`,
              source: label,
            });
          }
        }
      } catch {
        // ignore wiki parse errors
      }
    }
  }

  if (ddgRes.status === 'fulfilled' && ddgRes.value.ok) {
    const html = await ddgRes.value.text();
    const blockRegex =
      /<a[^>]*class="[^"]*result__a[^"]*"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?(?:<a[^>]*class="[^"]*result__snippet[^"]*"[^>]*>([\s\S]*?)<\/a>)?/gi;
    let match: RegExpExecArray | null;
    while ((match = blockRegex.exec(html)) !== null && results.length < 20) {
      let rawHref = match[1].replace(/&amp;/g, '&');
      if (rawHref.startsWith('//')) rawHref = `https:${rawHref}`;
      if (rawHref.includes('uddg=')) {
        try {
          const parsed = new URL(rawHref, 'https://duckduckgo.com');
          const realUrl = parsed.searchParams.get('uddg');
          if (realUrl) rawHref = realUrl;
        } catch {
          // keep rawHref
        }
      }
      const cleanUrl = sanitizeHttpHref(rawHref);
      const title = match[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      const snippet = (match[3] ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      if (cleanUrl !== '#' && title && !seen.has(cleanUrl)) {
        seen.add(cleanUrl);
        results.push({
          title,
          url: cleanUrl,
          snippet: snippet || cleanUrl,
          source: new URL(cleanUrl).hostname,
        });
      }
    }
  }

  return results;
}

function renderGooglePortalHtml(isImagesMode: boolean, originalUrl: string): string {
  const safeOriginalUrl = escapeHtml(sanitizeHttpHref(originalUrl));
  const shortcuts = [
    { label: 'Rusa (Cervidae)', q: 'Rusa Cervidae Indonesia' },
    { label: 'Kopi Gayo & Teh Melati', q: 'Kopi Arabika Gayo Teh Melati Indonesia' },
    { label: 'Burung Pemangsa Nusantara', q: 'Elang Jawa Rajawali Indonesia' },
    { label: 'Jerapah & Mamalia Herbivora', q: 'Jerapah Giraffa camelopardalis' },
  ];

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${isImagesMode ? 'Google Gambar' : 'Google'} — Browser Proxy</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; margin: 0; background: #fff; color: #202124; min-height: 100vh; display: flex; flex-direction: column; }
  .topbar { display: flex; justify-content: flex-end; align-items: center; gap: 14px; padding: 14px 22px; font-size: 13px; }
  .topbar a { color: #3c4043; text-decoration: none; }
  .topbar a:hover { text-decoration: underline; }
  .topbar .active { font-weight: 600; color: #1a73e8; }
  .center { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px 16px 72px; }
  .logo { font-size: 56px; font-weight: 700; letter-spacing: -0.04em; margin-bottom: 6px; user-select: none; }
  .g1 { color: #4285F4; } .g2 { color: #EA4335; } .g3 { color: #FBBC05; } .g4 { color: #4285F4; } .g5 { color: #34A853; } .g6 { color: #EA4335; }
  .sublogo { font-size: 12px; color: #1a73e8; font-weight: 600; margin-bottom: 22px; letter-spacing: 0.04em; text-transform: uppercase; }
  .search-form { width: 100%; max-width: 584px; }
  .search-box { display: flex; align-items: center; gap: 10px; border: 1px solid #dfe1e5; border-radius: 999px; padding: 10px 18px; background: #fff; box-shadow: 0 1px 6px rgba(32,33,36,0.08); }
  .search-box:focus-within { box-shadow: 0 2px 10px rgba(32,33,36,0.16); border-color: #d2d5da; }
  .search-box input { flex: 1; border: none; outline: none; font-size: 16px; color: #202124; background: transparent; }
  .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 22px; }
  .btn { background: #f8f9fa; border: 1px solid #dadce0; color: #3c4043; padding: 9px 18px; border-radius: 6px; font-size: 14px; font-weight: 500; cursor: pointer; text-decoration: none; }
  .btn-primary { background: #1a73e8; border-color: #1a73e8; color: #fff; }
  .btn:hover { box-shadow: 0 1px 3px rgba(0,0,0,0.12); }
  .chips { margin-top: 26px; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; max-width: 640px; }
  .chip { font-size: 12.5px; color: #1a73e8; background: #f1f6fe; border: 1px solid #d2e3fc; padding: 6px 12px; border-radius: 999px; text-decoration: none; }
  .chip:hover { background: #e4eefc; }
  .note { margin-top: 28px; font-size: 12px; color: #5f6368; text-align: center; max-width: 520px; line-height: 1.5; }
</style>
</head>
<body>
  <nav class="topbar">
    <a href="https://www.google.com/" class="${!isImagesMode ? 'active' : ''}">Penelusuran Web</a>
    <a href="https://www.google.com/imghp" class="${isImagesMode ? 'active' : ''}">Google Gambar</a>
    <a href="https://id.wikipedia.org/">Wikipedia ID</a>
    <a href="https://html.duckduckgo.com/html/">DuckDuckGo</a>
    <a href="${safeOriginalUrl}" target="_blank" rel="noopener noreferrer">Tab Eksternal ↗</a>
  </nav>
  <main class="center">
    <div class="logo"><span class="g1">G</span><span class="g2">o</span><span class="g3">o</span><span class="g4">g</span><span class="g5">l</span><span class="g6">e</span></div>
    <div class="sublogo">${isImagesMode ? 'Penelusuran Gambar (Wikimedia & Web)' : 'Penelusuran Web Terpadu (Anti-Blokir)'}</div>
    <form class="search-form" action="https://www.google.com/search" method="GET">
      ${isImagesMode ? '<input type="hidden" name="tbm" value="isch" />' : ''}
      <div class="search-box">
        <input type="text" name="q" autofocus placeholder="${isImagesMode ? 'Cari gambar flora, fauna, tokoh, tempat...' : 'Telusuri Google atau ketik kata kunci...'}" />
      </div>
      <div class="actions">
        <button class="btn btn-primary" type="submit">${isImagesMode ? 'Cari Gambar' : 'Penelusuran Google'}</button>
        <a class="btn" href="${isImagesMode ? 'https://www.google.com/' : 'https://www.google.com/imghp'}">${isImagesMode ? 'Mode Web' : 'Mode Gambar'}</a>
      </div>
    </form>
    <div class="chips">
      ${shortcuts
        .map(
          (s) =>
            `<a class="chip" href="https://www.google.com/search?q=${encodeURIComponent(s.q)}${
              isImagesMode ? '&tbm=isch' : ''
            }">${escapeHtml(s.label)}</a>`
        )
        .join('')}
    </div>
    <p class="note">Berjalan melalui proxy internal agar tidak terkena pemblokiran X-Frame-Options/CSP saat browsing di dalam aplikasi. Klik tautan hasil mana saja untuk membukanya langsung.</p>
  </main>
</body>
</html>`;
}

function renderSearchResultsHtml(
  query: string,
  hits: WebSearchHit[],
  originalGoogleUrl: string,
  isImages = false
): string {
  const safeQuery = escapeHtml(query);
  const safeGoogleUrl = escapeHtml(sanitizeHttpHref(originalGoogleUrl));

  const bodyContent =
    hits.length === 0
      ? `<div class="empty">Tidak ditemukan hasil web langsung untuk "<strong>${safeQuery}</strong>". Coba kata kunci lain atau buka langsung di tab eksternal.</div>`
      : isImages
      ? `<div class="img-grid">${hits
          .map(
            (h) => `
        <div class="img-card">
          <a class="img-thumb-link" href="${escapeHtml(h.url)}">
            ${
              h.thumbnailUrl
                ? `<img src="/api/browser-proxy?url=${encodeURIComponent(h.thumbnailUrl)}" alt="${escapeHtml(h.title)}" loading="lazy" />`
                : ''
            }
          </a>
          <div class="img-cap">
            <div class="img-title">${escapeHtml(h.title)}</div>
            <div class="img-src">${escapeHtml(h.source)}</div>
            <div class="img-actions">
              ${
                h.thumbnailUrl
                  ? `<button type="button" class="btn-attach" data-img="${escapeHtml(h.thumbnailUrl)}" data-src="${escapeHtml(h.url)}" data-title="${escapeHtml(h.title)}" data-source="${escapeHtml(h.source)}">Pasang ke Artikel</button>`
                  : ''
              }
              <a class="btn-open" href="${escapeHtml(h.url)}">Buka Sumber</a>
            </div>
          </div>
        </div>`
          )
          .join('\n')}</div>`
      : hits
          .map(
            (h) => `
      <article class="card">
        <div class="meta">${escapeHtml(h.source)} · <span>${escapeHtml(h.url)}</span></div>
        <a class="title" href="${escapeHtml(h.url)}">${escapeHtml(h.title)}</a>
        <p class="snippet">${escapeHtml(h.snippet)}</p>
      </article>`
          )
          .join('\n');

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${isImages ? 'Gambar: ' : 'Penelusuran Web: '}${safeQuery}</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; margin: 0; background: #fff; color: #1c1917; }
  header { position: sticky; top: 0; background: #fafaf9; border-bottom: 1px solid #e7e5e4; padding: 12px 16px; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; z-index: 10; }
  .brand { font-weight: 700; font-size: 16px; color: #14532d; letter-spacing: -0.02em; text-decoration: none; }
  form { flex: 1; min-width: 200px; display: flex; gap: 6px; max-width: 600px; }
  input[type="text"] { flex: 1; padding: 8px 12px; border: 1px solid #d6d3d1; border-radius: 999px; font-size: 14px; outline: none; }
  input[type="text"]:focus { border-color: #15803d; }
  button { padding: 8px 16px; border-radius: 999px; border: none; background: #14532d; color: #fff; font-weight: 600; font-size: 13px; cursor: pointer; }
  .tab { font-size: 12px; color: #44403c; text-decoration: none; border: 1px solid #d6d3d1; padding: 6px 10px; border-radius: 8px; background: #fff; }
  .tab.active { background: #ecfdf5; border-color: #15803d; color: #14532d; font-weight: 600; }
  main { max-width: 960px; margin: 0 auto; padding: 16px 14px 44px; }
  .info { font-size: 12px; color: #57534e; margin-bottom: 14px; }
  .card { margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px solid #f5f5f4; max-width: 760px; }
  .meta { font-size: 12px; color: #15803d; margin-bottom: 4px; word-break: break-all; }
  .meta span { color: #78716c; }
  .title { font-size: 17px; font-weight: 600; color: #1d4ed8; text-decoration: none; display: inline-block; margin-bottom: 4px; }
  .title:hover { text-decoration: underline; }
  .snippet { margin: 0; font-size: 13.5px; line-height: 1.55; color: #44403c; }
  .img-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 12px; }
  .img-card { border: 1px solid #e7e5e4; border-radius: 10px; overflow: hidden; background: #fff; display: flex; flex-direction: column; }
  .img-card:hover { border-color: #15803d; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
  .img-thumb-link { display: block; text-decoration: none; }
  .img-card img { width: 100%; height: 150px; object-fit: cover; background: #f5f5f4; display: block; }
  .img-cap { padding: 10px; flex: 1; display: flex; flex-direction: column; gap: 6px; }
  .img-title { font-size: 12.5px; font-weight: 600; color: #1c1917; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .img-src { font-size: 11px; color: #15803d; }
  .img-actions { margin-top: auto; display: flex; flex-direction: column; gap: 6px; padding-top: 4px; }
  .btn-attach { width: 100%; padding: 7px 10px; border-radius: 8px; border: none; background: #14532d; color: #fff; font-size: 12px; font-weight: 600; cursor: pointer; }
  .btn-attach:hover { background: #166534; }
  .btn-open { display: block; text-align: center; font-size: 11.5px; color: #44403c; text-decoration: none; border: 1px solid #d6d3d1; padding: 5px 8px; border-radius: 8px; background: #fafaf9; }
  .empty { padding: 24px; border: 1px solid #e7e5e4; border-radius: 12px; background: #fafaf9; color: #57534e; }
</style>
</head>
<body>
  <header>
    <a class="brand" href="https://www.google.com/">Pencarian Web</a>
    <form action="https://www.google.com/search" method="GET">
      ${isImages ? '<input type="hidden" name="tbm" value="isch" />' : ''}
      <input type="text" name="q" value="${safeQuery}" placeholder="Cari di web..." />
      <button type="submit">Cari</button>
    </form>
    <a class="tab ${!isImages ? 'active' : ''}" href="https://www.google.com/search?q=${encodeURIComponent(query)}">Web</a>
    <a class="tab ${isImages ? 'active' : ''}" href="https://www.google.com/search?q=${encodeURIComponent(query)}&tbm=isch">Gambar</a>
    <a class="tab" href="${safeGoogleUrl}" target="_blank" rel="noopener noreferrer">Tab Eksternal ↗</a>
  </header>
  <main>
    <div class="info">Menampilkan ${hits.length} hasil ${isImages ? 'gambar' : 'web'} langsung untuk <strong>&ldquo;${safeQuery}&rdquo;</strong>${isImages ? ' — klik &ldquo;Pasang ke Artikel&rdquo; untuk unduh &amp; simpan otomatis.' : ' — klik tautan untuk membuka di browser aplikasi.'}</div>
    ${bodyContent}
  </main>
</body>
</html>`;
}

function buildIframeBridgeScript(baseHref: string): string {
  const safeBaseJson = JSON.stringify(baseHref);
  return `<script>
(function() {
  var BASE_URL = ${safeBaseJson};
  function notifyNav(targetUrl) {
    try {
      var resolved = new URL(targetUrl, BASE_URL);
      if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:') return;
      window.parent.postMessage({ type: 'OSI_BROWSER_NAV', url: resolved.toString() }, '*');
    } catch (e) {}
  }
  function submitFormViaProxy(form) {
    try {
      var action = form.getAttribute('action') || BASE_URL;
      var dest = new URL(action, BASE_URL);
      var fd = new FormData(form);
      fd.forEach(function(val, key) {
        if (typeof val === 'string' && val.trim() !== '') {
          dest.searchParams.set(key, val);
        }
      });
      notifyNav(dest.toString());
    } catch (err) {}
  }
  document.addEventListener('click', function(e) {
    var btn = e.target && e.target.closest ? e.target.closest('button.btn-attach[data-img]') : null;
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      btn.textContent = 'Menyimpan...';
      btn.disabled = true;
      window.parent.postMessage({
        type: 'OSI_SAVE_IMAGE_TO_ARTICLE',
        imageUrl: btn.getAttribute('data-img') || '',
        sourceUrl: btn.getAttribute('data-src') || BASE_URL,
        title: btn.getAttribute('data-title') || 'Gambar Web',
        source: btn.getAttribute('data-source') || 'Web'
      }, '*');
      setTimeout(function() {
        btn.textContent = 'Terkirim ke Artikel';
        btn.disabled = false;
      }, 1200);
      return;
    }
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    if (a.getAttribute('target') === '_blank') return;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#' || /^javascript:/i.test(href) || /^mailto:/i.test(href)) return;
    e.preventDefault();
    notifyNav(href);
  }, true);
  document.addEventListener('submit', function(e) {
    var form = e.target;
    if (!form || !form.tagName || form.tagName.toLowerCase() !== 'form') return;
    var method = (form.getAttribute('method') || 'GET').toUpperCase();
    if (method !== 'GET') return;
    e.preventDefault();
    submitFormViaProxy(form);
  }, true);
  try {
    var origSubmit = HTMLFormElement.prototype.submit;
    HTMLFormElement.prototype.submit = function() {
      var method = (this.getAttribute('method') || 'GET').toUpperCase();
      if (method === 'GET') {
        submitFormViaProxy(this);
        return;
      }
      return origSubmit.apply(this, arguments);
    };
  } catch (e) {}
  try {
    if (window.navigation && typeof window.navigation.addEventListener === 'function') {
      window.navigation.addEventListener('navigate', function(ev) {
        try {
          var destUrl = ev.destination && ev.destination.url;
          if (!destUrl) return;
          if (destUrl.indexOf('/api/browser-proxy') !== -1) return;
          if (!/^https?:/i.test(destUrl)) return;
          if (ev.canIntercept) {
            ev.preventDefault();
            notifyNav(destUrl);
          }
        } catch (err) {}
      });
    }
  } catch (e) {}
})();
</script>`;
}

function rewriteProxiedHtml(rawHtml: string, finalUrl: string, injectBaseTag = true): string {
  let html = rawHtml
    .replace(/<meta[^>]+http-equiv=["']?(?:Content-Security-Policy|X-Frame-Options)[^>]*>/gi, '')
    .replace(
      /<meta([^>]+http-equiv=["']?refresh["']?[^>]+content=["'][^"']*url=)([^"'>\s]+)([^"']*["'][^>]*)>/gi,
      (_m, pre, target, post) => {
        try {
          const resolved = new URL(target, finalUrl).toString();
          return `<meta${pre}/api/browser-proxy?url=${encodeURIComponent(resolved)}${post}>`;
        } catch {
          return _m;
        }
      }
    )
    .replace(/\btarget=(["'])(?:_top|_parent)\1/gi, 'target=$1_self$1');

  if (injectBaseTag) {
    const safeBaseAttr = escapeHtml(finalUrl);
    const baseTag = `<base href="${safeBaseAttr}">`;
    if (/<head[^>]*>/i.test(html)) {
      html = html.replace(/<head[^>]*>/i, (m) => `${m}\n${baseTag}`);
    } else {
      html = `${baseTag}\n${html}`;
    }
  }

  const bridge = buildIframeBridgeScript(finalUrl);
  if (/<\/body>/i.test(html)) {
    html = html.replace(/<\/body>/i, `${bridge}\n</body>`);
  } else {
    html += `\n${bridge}`;
  }
  return html;
}

function setCrossOriginProxyHeaders(res: express.Response): void {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  res.removeHeader('X-Frame-Options');
  res.removeHeader('Content-Security-Policy');
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  app.get('/api/health', (_req, res) => {
    setCrossOriginProxyHeaders(res);
    res.json({ ok: true, proxy: true, platform: 'express' });
  });

  app.get('/api/web-search', async (req, res) => {
    setCrossOriginProxyHeaders(res);
    const query = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const isImages = req.query.images === '1' || req.query.images === 'true';
    if (!query) {
      res.status(400).json({ ok: false, error: 'Parameter q wajib diisi.' });
      return;
    }
    try {
      const hits = await fetchLiveSearchResults(query, isImages);
      res.json({ ok: true, query, isImages, hits });
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Gagal mengambil hasil pencarian web.',
        hits: [],
      });
    }
  });

  app.get('/api/fetch-image', async (req, res) => {
    setCrossOriginProxyHeaders(res);
    const rawUrl = typeof req.query.url === 'string' ? req.query.url.trim() : '';
    if (!rawUrl) {
      res.status(400).json({ ok: false, error: 'Parameter url wajib diisi.' });
      return;
    }
    try {
      const targetUrl = await assertSafePublicHttpUrl(rawUrl);
      const upstream = await fetch(targetUrl.toString(), {
        redirect: 'follow',
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
          Accept: 'image/webp,image/png,image/jpeg,image/*,*/*;q=0.8',
          Referer: targetUrl.origin + '/',
        },
      });
      if (!upstream.ok) {
        res.status(upstream.status).json({
          ok: false,
          error: `Server sumber mengembalikan HTTP ${upstream.status}`,
        });
        return;
      }
      const finalUrl = upstream.url || targetUrl.toString();
      await assertSafePublicHttpUrl(finalUrl);
      const contentType = (upstream.headers.get('content-type') || 'image/jpeg').split(';')[0].trim().toLowerCase();
      if (!contentType.startsWith('image/') && contentType !== 'application/octet-stream') {
        res.status(415).json({
          ok: false,
          error: `URL mengembalikan "${contentType}", bukan file gambar.`,
        });
        return;
      }
      const buf = Buffer.from(await upstream.arrayBuffer());
      if (buf.byteLength > MAX_PROXY_BYTES) {
        res.status(413).json({ ok: false, error: 'Ukuran gambar melebihi batas 8 MB.' });
        return;
      }
      const mimeType = contentType.startsWith('image/') ? contentType : 'image/jpeg';
      const dataUrl = `data:${mimeType};base64,${buf.toString('base64')}`;
      res.json({ ok: true, mimeType, dataUrl, byteSize: buf.byteLength });
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Gagal mengunduh gambar.',
      });
    }
  });

  app.get('/api/browser-proxy', async (req, res) => {
    setCrossOriginProxyHeaders(res);
    const rawUrl = typeof req.query.url === 'string' ? req.query.url.trim() : '';
    if (!rawUrl) {
      res.status(400).send('Parameter url wajib diisi.');
      return;
    }

    try {
      let targetUrl = await assertSafePublicHttpUrl(rawUrl);

      // Google homepage & Google Images portal: serve clean anti-block Search Portal
      const isGoogleHost = /(^|\.)google\.(com|co\.id)$/i.test(targetUrl.hostname);
      const qParam = targetUrl.searchParams.get('q')?.trim() || '';
      const isImagesMode =
        targetUrl.pathname.startsWith('/imghp') ||
        targetUrl.searchParams.get('tbm') === 'isch' ||
        targetUrl.searchParams.get('udm') === '2';

      if (isGoogleHost && !qParam && (targetUrl.pathname === '/' || targetUrl.pathname === '/webhp' || targetUrl.pathname === '/imghp')) {
        const portalHtml = rewriteProxiedHtml(
          renderGooglePortalHtml(isImagesMode, targetUrl.toString()),
          targetUrl.toString(),
          false
        );
        res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').send(portalHtml);
        return;
      }

      if (isGoogleHost && (targetUrl.pathname.startsWith('/search') || qParam)) {
        const query = qParam || 'Indonesia';
        const hits = await fetchLiveSearchResults(query, isImagesMode);
        const searchPageHtml = renderSearchResultsHtml(query, hits, targetUrl.toString(), isImagesMode);
        const rewritten = rewriteProxiedHtml(searchPageHtml, targetUrl.toString(), false);
        res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').send(rewritten);
        return;
      }

      // DuckDuckGo JS-free HTML mirror so DuckDuckGo searches work cleanly inside iframe
      if (/(^|\.)duckduckgo\.com$/i.test(targetUrl.hostname) && targetUrl.hostname.toLowerCase() !== 'html.duckduckgo.com') {
        const ddgHtmlUrl = new URL('https://html.duckduckgo.com/html/');
        if (qParam) ddgHtmlUrl.searchParams.set('q', qParam);
        targetUrl = await assertSafePublicHttpUrl(ddgHtmlUrl.toString());
      }

      const isWiki = /(^|\.)wik(ipedia|imedia)\.org$/i.test(targetUrl.hostname);
      const upstream = await fetch(targetUrl.toString(), {
        redirect: 'follow',
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        headers: {
          'User-Agent': isWiki
            ? 'UniversalOfflineEncyclopedia/2.3 (local-browser-proxy)'
            : 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
          Accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8',
          'Accept-Language': 'id-ID,id;q=0.9,en;q=0.8',
        },
      });

      const finalUrl = upstream.url || targetUrl.toString();
      await assertSafePublicHttpUrl(finalUrl);

      const contentType = upstream.headers.get('content-type') || 'application/octet-stream';
      const contentLenHeader = Number(upstream.headers.get('content-length') || 0);
      if (contentLenHeader > MAX_PROXY_BYTES) {
        res.status(413).send('Ukuran halaman melebihi batas proxy 8 MB.');
        return;
      }

      if (contentType.toLowerCase().includes('text/html')) {
        const html = await upstream.text();
        if (
          /(^|\.)google\.(com|co\.id)$/i.test(new URL(finalUrl).hostname) &&
          (html.includes('/httpservice/retry/enablejs') || html.includes('enablejs'))
        ) {
          const fallbackHtml = rewriteProxiedHtml(
            renderGooglePortalHtml(isImagesMode, finalUrl),
            finalUrl
          );
          res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').send(fallbackHtml);
          return;
        }
        const rewritten = rewriteProxiedHtml(html, finalUrl);
        res.status(upstream.status).setHeader('Content-Type', 'text/html; charset=utf-8').send(rewritten);
        return;
      }

      const buf = Buffer.from(await upstream.arrayBuffer());
      if (buf.byteLength > MAX_PROXY_BYTES) {
        res.status(413).send('Ukuran aset melebihi batas proxy 8 MB.');
        return;
      }
      res
        .status(upstream.status)
        .setHeader('Content-Type', contentType)
        .setHeader('X-Content-Type-Options', 'nosniff')
        .send(buf);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal memuat halaman melalui proxy.';
      res.status(502).setHeader('Content-Type', 'text/html; charset=utf-8').send(`<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><title>Gagal Memuat Halaman</title>
<style>body{font-family:system-ui,sans-serif;padding:32px;color:#1c1917;background:#fafaf9;} .box{max-width:560px;margin:24px auto;padding:24px;background:#fff;border:1px solid #e7e5e4;border-radius:12px;} h2{margin-top:0;font-size:18px;color:#991b1b;} p{font-size:14px;line-height:1.5;color:#44403c;} code{background:#f5f5f4;padding:2px 6px;border-radius:4px;font-size:12px;}</style>
</head><body><div class="box"><h2>Halaman Tidak Dapat Dimuat</h2><p>${escapeHtml(msg)}</p><p>URL: <code>${escapeHtml(rawUrl)}</code></p></div></body></html>`);
    }
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV === 'production' && fs.existsSync(path.join(__dirname, 'dist'))) {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        watch: null,
        ws: {
          server: httpServer,
        },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Universal Offline Encyclopedia server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
