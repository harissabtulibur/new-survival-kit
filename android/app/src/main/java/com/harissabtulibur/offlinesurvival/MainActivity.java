package com.harissabtulibur.offlinesurvival;

import android.annotation.SuppressLint;
import android.content.ComponentCallbacks2;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.net.Uri;
import android.os.BatteryManager;
import android.os.Build;
import android.os.Bundle;
import android.text.TextUtils;
import android.util.Base64;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.activity.OnBackPressedCallback;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.annotation.RequiresApi;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.InetAddress;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class MainActivity extends AppCompatActivity {

    private static final String APP_ORIGIN = "https://appassets.androidplatform.net";
    private static final String APP_HOST = "appassets.androidplatform.net";
    private static final int MAX_PROXY_BYTES = 8 * 1024 * 1024;
    private static final int CONNECT_TIMEOUT_MS = 10000;
    private static final int READ_TIMEOUT_MS = 12000;
    private static final int MAX_REDIRECTS = 5;

    private static final Pattern META_BLOCK_PATTERN = Pattern.compile(
            "<meta[^>]+http-equiv=[\"']?(?:Content-Security-Policy|X-Frame-Options)[^>]*>",
            Pattern.CASE_INSENSITIVE
    );
    private static final Pattern TARGET_TOP_PATTERN = Pattern.compile(
            "\\btarget=([\"'])(?:_top|_parent)\\1",
            Pattern.CASE_INSENSITIVE
    );
    private static final Pattern HEAD_OPEN_PATTERN = Pattern.compile("<head[^>]*>", Pattern.CASE_INSENSITIVE);
    private static final Pattern BODY_CLOSE_PATTERN = Pattern.compile("</body>", Pattern.CASE_INSENSITIVE);

    private WebView webView;
    private WebViewAssetLoader assetLoader;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        initWebView();
        applyImmersiveFullscreen();

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (webView != null && webView.canGoBack()) {
                    webView.goBack();
                } else {
                    setEnabled(false);
                    getOnBackPressedDispatcher().onBackPressed();
                }
            }
        });
    }

    @Override
    protected void onResume() {
        super.onResume();
        applyImmersiveFullscreen();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            applyImmersiveFullscreen();
        }
    }

    private void applyImmersiveFullscreen() {
        Window window = getWindow();
        if (window == null) return;
        WindowCompat.setDecorFitsSystemWindows(window, false);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = window.getAttributes();
            lp.layoutInDisplayCutoutMode =
                    WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            window.setAttributes(lp);
        }
        WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(window, window.getDecorView());
        if (controller != null) {
            controller.setSystemBarsBehavior(
                    WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            );
            controller.hide(WindowInsetsCompat.Type.statusBars());
        }
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) {
            window.addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
            window.getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
            );
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void initWebView() {
        webView = new WebView(this);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setMediaPlaybackRequiresUserGesture(false);

        webView.addJavascriptInterface(new OsiDeviceBridge(), "OsiDeviceBridge");
        webView.setWebViewClient(new SurvivalWebViewClient());
        webView.loadUrl(APP_ORIGIN + "/index.html");
    }

    private final class OsiDeviceBridge {
        @JavascriptInterface
        public String getBatteryJson() {
            try {
                IntentFilter ifilter = new IntentFilter(Intent.ACTION_BATTERY_CHANGED);
                Intent batteryStatus = registerReceiver(null, ifilter);
                int level = -1;
                int scale = 100;
                int status = -1;
                if (batteryStatus != null) {
                    level = batteryStatus.getIntExtra(BatteryManager.EXTRA_LEVEL, -1);
                    scale = batteryStatus.getIntExtra(BatteryManager.EXTRA_SCALE, 100);
                    status = batteryStatus.getIntExtra(BatteryManager.EXTRA_STATUS, -1);
                }
                int pct = -1;
                if (level >= 0 && scale > 0) {
                    pct = Math.round((level * 100f) / scale);
                } else {
                    BatteryManager bm = (BatteryManager) getSystemService(Context.BATTERY_SERVICE);
                    if (bm != null) {
                        pct = bm.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY);
                    }
                }
                boolean charging = status == BatteryManager.BATTERY_STATUS_CHARGING
                        || status == BatteryManager.BATTERY_STATUS_FULL;
                JSONObject json = new JSONObject();
                json.put("level", pct >= 0 && pct <= 100 ? pct : JSONObject.NULL);
                json.put("charging", charging);
                return json.toString();
            } catch (Exception ex) {
                return "{\"level\":null,\"charging\":false}";
            }
        }
    }

    @Override
    public void onTrimMemory(int level) {
        super.onTrimMemory(level);
        if (webView != null && level >= ComponentCallbacks2.TRIM_MEMORY_RUNNING_LOW) {
            webView.clearCache(false);
        }
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    private final class SurvivalWebViewClient extends WebViewClient {
        @Nullable
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            String host = uri.getHost() != null ? uri.getHost().toLowerCase(Locale.US) : "";
            String rawPath = uri.getPath() != null ? uri.getPath() : "";
            String lowerPath = rawPath.toLowerCase(Locale.US);

            if (APP_HOST.equals(host)) {
                if ("/api/health".equals(lowerPath) || "/__osi_health".equals(lowerPath)) {
                    return jsonResponse(200, "{\"ok\":true,\"proxy\":true,\"platform\":\"android\"}");
                }
                if ("/api/fetch-image".equals(lowerPath) || "/__osi_fetch_image".equals(lowerPath)) {
                    String target = uri.getQueryParameter("url");
                    return handleFetchImageJson(target);
                }
                if ("/api/browser-proxy".equals(lowerPath) || "/__osi_proxy".equals(lowerPath)) {
                    String target = uri.getQueryParameter("url");
                    return handleBrowserProxy(target);
                }
            }

            WebResourceResponse assetResponse = assetLoader.shouldInterceptRequest(uri);
            if (assetResponse != null) {
                if (lowerPath.endsWith(".svg")) {
                    assetResponse.setMimeType("image/svg+xml");
                } else if (lowerPath.endsWith(".jpg") || lowerPath.endsWith(".jpeg")) {
                    assetResponse.setMimeType("image/jpeg");
                } else if (lowerPath.endsWith(".png")) {
                    assetResponse.setMimeType("image/png");
                } else if (lowerPath.endsWith(".webp")) {
                    assetResponse.setMimeType("image/webp");
                } else if (lowerPath.endsWith(".js") || lowerPath.endsWith(".mjs")) {
                    assetResponse.setMimeType("application/javascript");
                } else if (lowerPath.endsWith(".css")) {
                    assetResponse.setMimeType("text/css");
                } else if (lowerPath.endsWith(".json") || lowerPath.endsWith(".webmanifest")) {
                    assetResponse.setMimeType("application/json");
                }
                return assetResponse;
            }

            boolean isStaticAsset = lowerPath.matches(".*\\.(svg|png|jpg|jpeg|webp|ico|js|mjs|css|json|webmanifest|woff2?)$");
            if (!isStaticAsset && APP_HOST.equals(host)) {
                return assetLoader.shouldInterceptRequest(Uri.parse(APP_ORIGIN + "/index.html"));
            }
            return null;
        }

        @Override
        public boolean shouldOverrideUrlLoading(@NonNull WebView view, @NonNull WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (APP_HOST.equals(uri.getHost())) {
                return false;
            }
            String scheme = uri.getScheme();
            if ("https".equalsIgnoreCase(scheme) || "http".equalsIgnoreCase(scheme)) {
                try {
                    Intent intent = new Intent(Intent.ACTION_VIEW, uri);
                    startActivity(intent);
                } catch (Exception ignored) {
                }
                return true;
            }
            return true;
        }

        @RequiresApi(api = Build.VERSION_CODES.O)
        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            if (view == webView) {
                ViewGroup parent = (ViewGroup) view.getParent();
                if (parent != null) {
                    parent.removeView(view);
                }
                view.destroy();
                webView = null;
                runOnUiThread(() -> initWebView());
                return true;
            }
            return super.onRenderProcessGone(view, detail);
        }
    }

    private static Map<String, String> corsHeaders() {
        Map<String, String> headers = new HashMap<>();
        headers.put("Access-Control-Allow-Origin", "*");
        headers.put("Cross-Origin-Resource-Policy", "cross-origin");
        headers.put("Cache-Control", "no-store");
        return headers;
    }

    private static WebResourceResponse jsonResponse(int statusCode, String jsonBody) {
        byte[] bytes = jsonBody.getBytes(StandardCharsets.UTF_8);
        return new WebResourceResponse(
                "application/json",
                "utf-8",
                statusCode,
                statusCode >= 400 ? "Error" : "OK",
                corsHeaders(),
                new ByteArrayInputStream(bytes)
        );
    }

    private static WebResourceResponse htmlResponse(int statusCode, String html) {
        byte[] bytes = html.getBytes(StandardCharsets.UTF_8);
        return new WebResourceResponse(
                "text/html",
                "utf-8",
                statusCode,
                statusCode >= 400 ? "Error" : "OK",
                corsHeaders(),
                new ByteArrayInputStream(bytes)
        );
    }

    private static String normalizeAndValidatePublicUrl(@Nullable String rawUrl) throws IOException {
        if (rawUrl == null || rawUrl.trim().isEmpty()) {
            throw new IOException("Parameter url wajib diisi.");
        }
        String trimmed = rawUrl.trim();
        Uri parsed = Uri.parse(trimmed);
        String scheme = parsed.getScheme() != null ? parsed.getScheme().toLowerCase(Locale.US) : "";
        if ("http".equals(scheme)) {
            trimmed = "https://" + trimmed.substring(7);
            parsed = Uri.parse(trimmed);
        } else if (!"https".equals(scheme)) {
            throw new IOException("Hanya protokol HTTPS/HTTP yang didukung.");
        }
        String host = parsed.getHost() != null ? parsed.getHost().toLowerCase(Locale.US) : "";
        if (host.isEmpty() || "localhost".equals(host) || host.endsWith(".localhost")
                || host.endsWith(".local") || host.endsWith(".internal")) {
            throw new IOException("Host lokal/internal diblokir demi keamanan.");
        }
        InetAddress[] addresses = InetAddress.getAllByName(host);
        if (addresses.length == 0) {
            throw new IOException("Domain tidak dapat diresolusi: " + host);
        }
        for (InetAddress addr : addresses) {
            if (addr.isAnyLocalAddress()
                    || addr.isLoopbackAddress()
                    || addr.isLinkLocalAddress()
                    || addr.isSiteLocalAddress()
                    || addr.isMulticastAddress()) {
                throw new IOException("Akses ke jaringan privat/lokal diblokir.");
            }
        }
        return trimmed;
    }

    private static final class FetchedPayload {
        final int statusCode;
        final String finalUrl;
        final String contentType;
        final byte[] bytes;

        FetchedPayload(int statusCode, String finalUrl, String contentType, byte[] bytes) {
            this.statusCode = statusCode;
            this.finalUrl = finalUrl;
            this.contentType = contentType;
            this.bytes = bytes;
        }
    }

    private static FetchedPayload fetchSafeUrl(String initialUrl, String acceptHeader) throws IOException {
        String currentUrl = normalizeAndValidatePublicUrl(initialUrl);
        for (int hop = 0; hop <= MAX_REDIRECTS; hop++) {
            URL url = new URL(currentUrl);
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();
            conn.setInstanceFollowRedirects(false);
            conn.setConnectTimeout(CONNECT_TIMEOUT_MS);
            conn.setReadTimeout(READ_TIMEOUT_MS);
            conn.setRequestProperty("User-Agent",
                    "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36");
            conn.setRequestProperty("Accept", acceptHeader);
            conn.setRequestProperty("Accept-Language", "id-ID,id;q=0.9,en;q=0.8");

            int code = conn.getResponseCode();
            if (code >= 300 && code < 400) {
                String loc = conn.getHeaderField("Location");
                conn.disconnect();
                if (loc == null || loc.trim().isEmpty()) {
                    throw new IOException("Redirect kosong dari server.");
                }
                URL nextUrl = new URL(url, loc.trim());
                currentUrl = normalizeAndValidatePublicUrl(nextUrl.toString());
                continue;
            }

            int contentLen = conn.getContentLength();
            if (contentLen > MAX_PROXY_BYTES) {
                conn.disconnect();
                throw new IOException("Ukuran konten melebihi batas 8 MB.");
            }

            InputStream in = code >= 400 ? conn.getErrorStream() : conn.getInputStream();
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            if (in != null) {
                byte[] buffer = new byte[16384];
                int total = 0;
                int read;
                while ((read = in.read(buffer)) != -1) {
                    total += read;
                    if (total > MAX_PROXY_BYTES) {
                        in.close();
                        conn.disconnect();
                        throw new IOException("Ukuran konten melebihi batas 8 MB.");
                    }
                    out.write(buffer, 0, read);
                }
                in.close();
            }
            String ct = conn.getContentType();
            conn.disconnect();
            return new FetchedPayload(
                    code,
                    currentUrl,
                    ct != null ? ct : "application/octet-stream",
                    out.toByteArray()
            );
        }
        throw new IOException("Terlalu banyak pengalihan (redirect).");
    }

    private WebResourceResponse handleFetchImageJson(@Nullable String rawUrl) {
        try {
            FetchedPayload payload = fetchSafeUrl(rawUrl, "image/webp,image/png,image/jpeg,image/*,*/*;q=0.8");
            if (payload.statusCode >= 400) {
                return jsonResponse(payload.statusCode,
                        "{\"ok\":false,\"error\":" + JSONObject.quote("Server mengembalikan HTTP " + payload.statusCode) + "}");
            }
            String mime = payload.contentType.split(";")[0].trim().toLowerCase(Locale.US);
            if (!mime.startsWith("image/") && !"application/octet-stream".equals(mime)) {
                return jsonResponse(415,
                        "{\"ok\":false,\"error\":" + JSONObject.quote("Tipe konten bukan gambar: " + mime) + "}");
            }
            if (!mime.startsWith("image/")) {
                mime = "image/jpeg";
            }
            String b64 = Base64.encodeToString(payload.bytes, Base64.NO_WRAP);
            String dataUrl = "data:" + mime + ";base64," + b64;
            JSONObject obj = new JSONObject();
            obj.put("ok", true);
            obj.put("mimeType", mime);
            obj.put("dataUrl", dataUrl);
            obj.put("byteSize", payload.bytes.length);
            return jsonResponse(200, obj.toString());
        } catch (Exception ex) {
            String msg = ex.getMessage() != null ? ex.getMessage() : "Gagal mengunduh gambar.";
            return jsonResponse(502, "{\"ok\":false,\"error\":" + JSONObject.quote(msg) + "}");
        }
    }

    private WebResourceResponse handleBrowserProxy(@Nullable String rawUrl) {
        try {
            String safeUrl = normalizeAndValidatePublicUrl(rawUrl);
            Uri parsed = Uri.parse(safeUrl);
            String host = parsed.getHost() != null ? parsed.getHost().toLowerCase(Locale.US) : "";
            String path = parsed.getPath() != null ? parsed.getPath() : "/";
            String q = parsed.getQueryParameter("q");
            boolean isImagesMode = path.startsWith("/imghp")
                    || "isch".equals(parsed.getQueryParameter("tbm"))
                    || "2".equals(parsed.getQueryParameter("udm"));

            boolean isGoogleHost = host.equals("google.com")
                    || host.endsWith(".google.com")
                    || host.equals("google.co.id")
                    || host.endsWith(".google.co.id");

            if (isGoogleHost && (q == null || q.trim().isEmpty())
                    && ("/".equals(path) || "/webhp".equals(path) || "/imghp".equals(path) || path.isEmpty())) {
                String html = rewriteProxiedHtml(buildGooglePortalHtml(isImagesMode), safeUrl, false);
                return htmlResponse(200, html);
            }

            if (isGoogleHost && (path.startsWith("/search") || (q != null && !q.trim().isEmpty()))) {
                String query = q != null && !q.trim().isEmpty() ? q.trim() : "Indonesia";
                String html = rewriteProxiedHtml(buildLiveSearchHtml(query, isImagesMode), safeUrl, false);
                return htmlResponse(200, html);
            }

            FetchedPayload payload = fetchSafeUrl(
                    safeUrl,
                    "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/png,image/jpeg,*/*;q=0.8"
            );
            String lowerCt = payload.contentType.toLowerCase(Locale.US);
            if (lowerCt.contains("text/html")) {
                String html = new String(payload.bytes, StandardCharsets.UTF_8);
                String rewritten = rewriteProxiedHtml(html, payload.finalUrl, true);
                return htmlResponse(payload.statusCode >= 200 ? payload.statusCode : 200, rewritten);
            }

            String mime = payload.contentType.split(";")[0].trim();
            if (mime.isEmpty()) mime = "application/octet-stream";
            return new WebResourceResponse(
                    mime,
                    null,
                    payload.statusCode >= 200 ? payload.statusCode : 200,
                    "OK",
                    corsHeaders(),
                    new ByteArrayInputStream(payload.bytes)
            );
        } catch (Exception ex) {
            String msg = ex.getMessage() != null ? ex.getMessage() : "Gagal memuat halaman.";
            String errHtml = "<!DOCTYPE html><html lang='id'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>"
                    + "<style>body{font-family:sans-serif;padding:24px;background:#fafaf9;color:#1c1917}.box{max-width:520px;margin:16px auto;padding:20px;background:#fff;border:1px solid #e7e5e4;border-radius:12px}h2{margin-top:0;font-size:17px;color:#991b1b}p{font-size:14px;line-height:1.5;color:#44403c}</style>"
                    + "</head><body><div class='box'><h2>Halaman Tidak Dapat Dimuat</h2><p>" + escapeHtml(msg) + "</p></div></body></html>";
            return htmlResponse(502, errHtml);
        }
    }

    private String buildGooglePortalHtml(boolean isImagesMode) {
        return "<!DOCTYPE html><html lang='id'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>"
                + "<title>Pencarian Online</title><style>"
                + "body{font-family:system-ui,sans-serif;margin:0;background:#fff;color:#1c1917;padding:20px;}"
                + ".wrap{max-width:540px;margin:24px auto;text-align:center;}"
                + "h1{font-size:26px;color:#14532d;margin-bottom:6px;}"
                + "p{font-size:13px;color:#57534e;margin-bottom:18px;}"
                + "form{display:flex;gap:8px;margin-bottom:16px;}"
                + "input{flex:1;padding:11px 14px;border:1px solid #d6d3d1;border-radius:12px;font-size:15px;}"
                + "button{padding:11px 18px;border:none;border-radius:12px;background:#14532d;color:#fff;font-weight:600;}"
                + ".links{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;}"
                + ".chip{padding:8px 12px;border-radius:10px;background:#ecfdf5;color:#14532d;text-decoration:none;font-size:13px;border:1px solid #a7f3d0;}"
                + "</style></head><body><div class='wrap'>"
                + "<h1>" + (isImagesMode ? "Cari Gambar Online" : "Cari Referensi Web") + "</h1>"
                + "<p>Mode Proxy Android aktif — bebas error X-Frame-Options &amp; CSP.</p>"
                + "<form action='https://www.google.com/search' method='GET'>"
                + (isImagesMode ? "<input type='hidden' name='tbm' value='isch'/>" : "")
                + "<input type='text' name='q' placeholder='Ketik kata kunci flora, fauna, atau topik...' />"
                + "<button type='submit'>Cari</button></form>"
                + "<div class='links'>"
                + "<a class='chip' href='https://id.wikipedia.org/'>Wikipedia Indonesia</a>"
                + "<a class='chip' href='https://www.google.com/search?q=Komodo&tbm=isch'>Gambar Komodo</a>"
                + "<a class='chip' href='https://www.google.com/search?q=Tanaman+Obat+Indonesia&tbm=isch'>Gambar Tanaman Obat</a>"
                + "</div></div></body></html>";
    }

    private String buildLiveSearchHtml(String query, boolean isImagesMode) {
        StringBuilder body = new StringBuilder();
        try {
            String encQ = URLEncoder.encode(query, "UTF-8");
            if (isImagesMode) {
                List<String[]> items = new ArrayList<>();
                try {
                    FetchedPayload wiki = fetchSafeUrl(
                            "https://id.wikipedia.org/w/api.php?action=query&format=json&generator=search&gsrsearch="
                                    + encQ + "&gsrlimit=10&prop=pageimages|info&inprop=url&piprop=thumbnail&pithumbsize=480",
                            "application/json"
                    );
                    JSONObject root = new JSONObject(new String(wiki.bytes, StandardCharsets.UTF_8));
                    JSONObject qObj = root.optJSONObject("query");
                    JSONObject pages = qObj != null ? qObj.optJSONObject("pages") : null;
                    if (pages != null) {
                        JSONArray keys = pages.names();
                        if (keys != null) {
                            for (int i = 0; i < keys.length(); i++) {
                                JSONObject p = pages.optJSONObject(keys.getString(i));
                                if (p == null) continue;
                                JSONObject thumb = p.optJSONObject("thumbnail");
                                String thumbUrl = thumb != null ? thumb.optString("source", "") : "";
                                String pageUrl = p.optString("fullurl", "");
                                String title = p.optString("title", query);
                                if (!thumbUrl.isEmpty() && !pageUrl.isEmpty()) {
                                    items.add(new String[]{title, pageUrl, thumbUrl, "Wikipedia Indonesia"});
                                }
                            }
                        }
                    }
                } catch (Exception ignored) {
                }

                try {
                    FetchedPayload commons = fetchSafeUrl(
                            "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch="
                                    + encQ + "&gsrlimit=10&prop=imageinfo&iiprop=url|mime&iiurlwidth=480",
                            "application/json"
                    );
                    JSONObject root = new JSONObject(new String(commons.bytes, StandardCharsets.UTF_8));
                    JSONObject qObj = root.optJSONObject("query");
                    JSONObject pages = qObj != null ? qObj.optJSONObject("pages") : null;
                    if (pages != null) {
                        JSONArray keys = pages.names();
                        if (keys != null) {
                            for (int i = 0; i < keys.length(); i++) {
                                JSONObject p = pages.optJSONObject(keys.getString(i));
                                if (p == null) continue;
                                JSONArray infoArr = p.optJSONArray("imageinfo");
                                if (infoArr == null || infoArr.length() == 0) continue;
                                JSONObject info = infoArr.optJSONObject(0);
                                if (info == null) continue;
                                String mime = info.optString("mime", "").toLowerCase(Locale.US);
                                if (!mime.startsWith("image/")) continue;
                                String thumbUrl = info.optString("thumburl", info.optString("url", ""));
                                String descUrl = info.optString("descriptionurl", info.optString("url", ""));
                                String title = p.optString("title", query).replaceFirst("^File:", "");
                                if (!thumbUrl.isEmpty() && !descUrl.isEmpty()) {
                                    items.add(new String[]{title, descUrl, thumbUrl, "Wikimedia Commons"});
                                }
                            }
                        }
                    }
                } catch (Exception ignored) {
                }

                if (items.isEmpty()) {
                    body.append("<p>Tidak ada hasil gambar untuk \"").append(escapeHtml(query)).append("\".</p>");
                } else {
                    body.append("<div class='grid'>");
                    for (String[] item : items) {
                        String proxiedThumb = APP_ORIGIN + "/__osi_proxy?url=" + URLEncoder.encode(item[2], "UTF-8");
                        body.append("<div class='card'>")
                                .append("<img src='").append(escapeHtml(proxiedThumb)).append("' alt='").append(escapeHtml(item[0])).append("' loading='lazy'/>")
                                .append("<div class='cap'><div class='t'>").append(escapeHtml(item[0])).append("</div>")
                                .append("<div class='s'>").append(escapeHtml(item[3])).append("</div>")
                                .append("<button type='button' class='btn-attach' data-img='").append(escapeHtml(item[2]))
                                .append("' data-src='").append(escapeHtml(item[1]))
                                .append("' data-title='").append(escapeHtml(item[0]))
                                .append("' data-source='").append(escapeHtml(item[3])).append("'>Pasang ke Artikel</button>")
                                .append("</div></div>");
                    }
                    body.append("</div>");
                }
            } else {
                FetchedPayload wiki = fetchSafeUrl(
                        "https://id.wikipedia.org/w/api.php?action=opensearch&format=json&limit=8&search=" + encQ,
                        "application/json"
                );
                JSONArray arr = new JSONArray(new String(wiki.bytes, StandardCharsets.UTF_8));
                JSONArray titles = arr.optJSONArray(1);
                JSONArray descs = arr.optJSONArray(2);
                JSONArray urls = arr.optJSONArray(3);
                if (titles != null && urls != null && titles.length() > 0) {
                    for (int i = 0; i < titles.length(); i++) {
                        String t = titles.optString(i, "");
                        String d = descs != null ? descs.optString(i, "") : "";
                        String u = urls.optString(i, "");
                        if (t.isEmpty() || u.isEmpty()) continue;
                        body.append("<div class='hit'><a href='").append(escapeHtml(u)).append("'>")
                                .append(escapeHtml(t)).append("</a><p>").append(escapeHtml(d)).append("</p></div>");
                    }
                } else {
                    body.append("<p>Tidak ditemukan hasil untuk \"").append(escapeHtml(query)).append("\".</p>");
                }
            }
        } catch (Exception ex) {
            body.append("<p>Gagal mencari: ").append(escapeHtml(String.valueOf(ex.getMessage()))).append("</p>");
        }

        return "<!DOCTYPE html><html lang='id'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>"
                + "<title>Hasil: " + escapeHtml(query) + "</title><style>"
                + "body{font-family:system-ui,sans-serif;margin:0;padding:14px;background:#fff;color:#1c1917;}"
                + "form{display:flex;gap:8px;margin-bottom:14px;}"
                + "input{flex:1;padding:9px 12px;border:1px solid #d6d3d1;border-radius:10px;font-size:14px;}"
                + "button{padding:9px 14px;border:none;border-radius:10px;background:#14532d;color:#fff;font-weight:600;}"
                + ".grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;}"
                + ".card{border:1px solid #e7e5e4;border-radius:10px;overflow:hidden;display:flex;flex-direction:column;}"
                + ".card img{width:100%;height:130px;object-fit:cover;background:#f5f5f4;}"
                + ".cap{padding:8px;display:flex;flex-direction:column;gap:5px;flex:1;}"
                + ".t{font-size:12px;font-weight:600;line-height:1.3;}.s{font-size:11px;color:#15803d;}"
                + ".btn-attach{margin-top:auto;width:100%;padding:7px;border-radius:8px;font-size:12px;}"
                + ".hit{padding:10px 0;border-bottom:1px solid #f5f5f4;}"
                + ".hit a{font-size:15px;font-weight:600;color:#1d4ed8;text-decoration:none;}"
                + ".hit p{margin:4px 0 0;font-size:13px;color:#44403c;}"
                + "</style></head><body>"
                + "<form action='https://www.google.com/search' method='GET'>"
                + (isImagesMode ? "<input type='hidden' name='tbm' value='isch'/>" : "")
                + "<input type='text' name='q' value='" + escapeHtml(query) + "'/>"
                + "<button type='submit'>Cari</button></form>"
                + body
                + "</body></html>";
    }

    private static String rewriteProxiedHtml(String rawHtml, String finalUrl, boolean injectBaseTag) {
        String html = META_BLOCK_PATTERN.matcher(rawHtml).replaceAll("");
        html = TARGET_TOP_PATTERN.matcher(html).replaceAll("target=$1_self$1");

        if (injectBaseTag) {
            String baseTag = "<base href=\"" + escapeHtml(finalUrl) + "\">";
            Matcher headMatcher = HEAD_OPEN_PATTERN.matcher(html);
            if (headMatcher.find()) {
                html = headMatcher.replaceFirst(Matcher.quoteReplacement(headMatcher.group() + "\n" + baseTag));
            } else {
                html = baseTag + "\n" + html;
            }
        }

        String bridge = "<script>(function(){"
                + "var BASE_URL=" + JSONObject.quote(finalUrl) + ";"
                + "function notifyNav(u){try{var r=new URL(u,BASE_URL);if(r.protocol==='http:'||r.protocol==='https:'){window.parent.postMessage({type:'OSI_BROWSER_NAV',url:r.toString()},'*');}}catch(e){}}"
                + "document.addEventListener('click',function(e){"
                + "var b=e.target&&e.target.closest?e.target.closest('button.btn-attach[data-img]'):null;"
                + "if(b){e.preventDefault();b.textContent='Menyimpan...';window.parent.postMessage({type:'OSI_SAVE_IMAGE_TO_ARTICLE',imageUrl:b.getAttribute('data-img')||'',sourceUrl:b.getAttribute('data-src')||BASE_URL,title:b.getAttribute('data-title')||'Gambar',source:b.getAttribute('data-source')||'Web'},'*');setTimeout(function(){b.textContent='Terkirim';},1000);return;}"
                + "var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;"
                + "if(!a||a.getAttribute('target')==='_blank')return;"
                + "var h=a.getAttribute('href')||'';if(!h||h.charAt(0)==='#'||/^javascript:/i.test(h))return;"
                + "e.preventDefault();notifyNav(h);},true);"
                + "document.addEventListener('submit',function(e){"
                + "var f=e.target;if(!f||!f.tagName||f.tagName.toLowerCase()!=='form')return;"
                + "if((f.getAttribute('method')||'GET').toUpperCase()!=='GET')return;"
                + "e.preventDefault();try{var d=new URL(f.getAttribute('action')||BASE_URL,BASE_URL);new FormData(f).forEach(function(v,k){if(typeof v==='string'&&v.trim()!=='')d.searchParams.set(k,v);});notifyNav(d.toString());}catch(err){}},true);"
                + "})();</script>";

        Matcher bodyClose = BODY_CLOSE_PATTERN.matcher(html);
        if (bodyClose.find()) {
            html = bodyClose.replaceFirst(Matcher.quoteReplacement(bridge + "\n</body>"));
        } else {
            html = html + "\n" + bridge;
        }
        return html;
    }

    private static String escapeHtml(String input) {
        return TextUtils.htmlEncode(input == null ? "" : input);
    }
}
