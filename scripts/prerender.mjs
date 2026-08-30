// Prerenders the SPA routes in dist/ to static HTML so search engines and
// AI crawlers (which often don't execute JavaScript) see full page content.
// Runs automatically after `npm run build` (postbuild). Requires Chrome or
// Edge; the build FAILS if none is found, since shipping an unprerendered
// bundle would silently strip every page's content from crawlers.

import { createServer } from "node:http";
import { readFileSync, existsSync, mkdirSync, writeFileSync, statSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, "..", "dist");
const PORT = 45170;

const ROUTES = [
  "/",
  "/services",
  "/services/web-development-bangalore",
  "/services/custom-software-development-bangalore",
  "/services/ai-automation-bangalore",
  "/services/ai-agents-bangalore",
  "/industries/healthcare-bangalore",
  "/industries/real-estate-bangalore",
  "/industries/ecommerce-bangalore",
  "/industries/restaurants-bangalore",
  "/industries/education-bangalore",
  "/industries/manufacturing-bangalore",
  "/industries/finance-fintech-bangalore",
  "/industries/logistics-retail-bangalore",
  "/about",
  "/team",
  "/contact",
];

// Resolve a Chrome/Edge binary. Works on Windows, macOS and Linux (Cloud Shell,
// CI containers). Forward slashes are valid on Windows too.
// Order: explicit env var -> system install -> puppeteer's downloaded browser.
const findBrowser = () => {
  const fromEnv = process.env.PUPPETEER_EXECUTABLE_PATH || process.env.CHROME_PATH;
  if (fromEnv && existsSync(fromEnv)) return fromEnv;

  const candidates = [
    // Windows
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    // Linux
    "/usr/bin/google-chrome-stable",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium-browser",
    "/usr/bin/chromium",
    "/snap/bin/chromium",
    // macOS
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ];
  const installed = candidates.find((p) => existsSync(p));
  if (installed) return installed;

  // Browser downloaded by: npx @puppeteer/browsers install chrome@stable
  // That CLI installs into the CURRENT directory by default, and into the
  // puppeteer cache when PUPPETEER_CACHE_DIR is set - so check both.
  const roots = [
    process.env.PUPPETEER_CACHE_DIR,
    join(homedir(), ".cache", "puppeteer"),
    process.cwd(),
    join(__dirname, ".."),
  ].filter(Boolean);
  const relatives = [
    "chrome-linux64/chrome",
    "chrome-headless-shell-linux64/chrome-headless-shell",
    "chrome-win64/chrome.exe",
    "chrome-mac-x64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
    "chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
  ];
  for (const root of roots) {
    try {
      for (const build of readdirSync(join(root, "chrome"))) {
        for (const rel of relatives) {
          const p = join(root, "chrome", build, rel);
          if (existsSync(p)) return p;
        }
      }
    } catch {
      /* this root has no download; try the next */
    }
  }
  return null;
};

const MIME = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml",
  ".txt": "text/plain",
};

const browserPath = findBrowser();
if (!browserPath) {
  // Skipping silently would ship a JS-only shell: crawlers and AI bots would
  // see an empty page and every prerendered SEO route would vanish. Fail the
  // build unless the caller explicitly opted out.
  if (process.env.SKIP_PRERENDER === "1") {
    console.warn("[prerender] No browser found — skipped (SKIP_PRERENDER=1).");
    process.exit(0);
  }
  [
    "[prerender] No Chrome/Edge found — refusing to ship an unprerendered build.",
    "  Install one, then rebuild:",
    "    npx @puppeteer/browsers install chrome@stable",
    "  Or point at an existing binary:",
    "    export PUPPETEER_EXECUTABLE_PATH=/usr/bin/google-chrome",
    "  To bypass deliberately (NOT for production): SKIP_PRERENDER=1",
  ].forEach((line) => console.error(line));
  process.exit(1);
}
console.log(`[prerender] Using browser: ${browserPath}`);
if (!existsSync(join(DIST, "index.html"))) {
  console.error("[prerender] dist/index.html not found — run vite build first.");
  process.exit(1);
}

// Minimal static server with SPA fallback (mirrors production .htaccess).
const server = createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let filePath = join(DIST, urlPath);
  try {
    if (existsSync(filePath) && statSync(filePath).isFile()) {
      res.setHeader("Content-Type", MIME[extname(filePath)] || "application/octet-stream");
      res.end(readFileSync(filePath));
      return;
    }
  } catch {
    /* fall through to SPA fallback */
  }
  res.setHeader("Content-Type", "text/html");
  res.end(readFileSync(join(DIST, "index.html")));
});

await new Promise((resolve) => server.listen(PORT, resolve));

const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  // Prerendering loads every route in a real browser, which would fire a
  // PageView into GA and the Meta Pixel for each one. Block the analytics
  // endpoints so builds never pollute production reporting.
  const ANALYTICS_HOSTS = [
    "connect.facebook.net",
    "facebook.com/tr",
    "googletagmanager.com",
    "google-analytics.com",
  ];
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const url = req.url();
    if (ANALYTICS_HOSTS.some((h) => url.includes(h))) {
      req.abort();
    } else {
      req.continue();
    }
  });

  for (const route of ROUTES) {
    const url = `http://localhost:${PORT}${route}`;
    await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
    // Let lazy chunks and below-the-fold sections settle.
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
      return new Promise((r) => setTimeout(r, 1200));
    });
    await page.evaluate(() => window.scrollTo(0, 0));

    const html = await page.evaluate(() => {
      // Animation libraries leave elements at opacity 0 / translated if they
      // were never scrolled into view — normalize so crawlers see content.
      // The fbq/gtag bootstrappers insert their own <script> tags at runtime.
      // Baking those into the snapshot would load them a second time in
      // production; the static snippets in index.html re-bootstrap on their own.
      document
        .querySelectorAll(
          'script[src*="connect.facebook.net"], script[src*="google-analytics.com"]'
        )
        .forEach((tag) => tag.remove());
      document.querySelectorAll("[style]").forEach((el) => {
        if (el.style.opacity === "0") el.style.opacity = "";
        if (el.style.transform) el.style.transform = "";
      });
      return "<!doctype html>" + document.documentElement.outerHTML;
    });

    const outDir = route === "/" ? DIST : join(DIST, route.slice(1));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "index.html"), html);
    console.log(`[prerender] ${route} -> ${join(outDir, "index.html").replace(DIST, "dist")} (${(html.length / 1024).toFixed(0)} KB)`);
  }
} finally {
  await browser.close();
  server.close();
}

console.log("[prerender] Done.");
