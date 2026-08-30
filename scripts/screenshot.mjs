// Dev helper: screenshot pages from the local dev server for visual checks.
import puppeteer from "puppeteer-core";
import { existsSync } from "node:fs";

const browserPath = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
].find((p) => existsSync(p));

const [route = "/", out = "screenshot.png", mobile = ""] = process.argv.slice(2);

const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});
const page = await browser.newPage();
await page.setViewport(
  mobile === "mobile" ? { width: 390, height: 844, isMobile: true } : { width: 1366, height: 900 }
);
await page.goto(`http://localhost:8080${route}`, { waitUntil: "networkidle0", timeout: 60000 });
await new Promise((r) => setTimeout(r, 1500));
await page.screenshot({ path: out, fullPage: false });
await browser.close();
console.log(`saved ${out}`);
