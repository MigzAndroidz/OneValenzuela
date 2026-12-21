// End-to-end UI verification for One Valenzuela.
// Usage: BASE_URL=http://localhost:3000 SHOTS_DIR=./screenshots node scripts/verify-ui.mjs
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const SHOTS = process.env.SHOTS_DIR ?? "";
const ROUTES = ["/", "/workspace", "/services", "/barangays", "/emergency", "/discover", "/open-data", "/about"];
const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

const failures = [];
const fail = (msg) => {
  failures.push(msg);
  console.log(`  ✗ ${msg}`);
};
const ok = (msg) => console.log(`  ✓ ${msg}`);
function check(cond, good, bad) {
  if (cond) ok(good);
  else fail(bad);
}

function track(page, label) {
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => {
    const url = r.url();
    if (url.startsWith(BASE) && !url.includes("_rsc")) errors.push(`requestfailed: ${url} ${r.failure()?.errorText}`);
  });
  return () => {
    if (errors.length) errors.forEach((e) => fail(`${label} ${e}`));
    else ok(`${label} no console/page errors`);
  };
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForFunction(() => window.scrollY === 0);
}

async function checkImages(page, label) {
  await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 }).catch(() => {});
  const bad = await page.evaluate(() =>
    [...document.images].filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.currentSrc || i.src),
  );
  const count = await page.evaluate(() => document.images.length);
  if (bad.length) fail(`${label} broken images: ${bad.join(", ")}`);
  else ok(`${label} ${count} images rendered (complete && naturalWidth > 0)`);
}

async function checkOverflow(page, label) {
  const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  if (o.sw > o.cw) fail(`${label} horizontal overflow ${o.sw} > ${o.cw}`);
  else ok(`${label} no horizontal overflow (${o.sw} <= ${o.cw})`);
}

async function setLang(page, lang) {
  await page.evaluate((l) => localStorage.setItem("ov-lang", l), lang);
  await page.reload({ waitUntil: "networkidle" });
}

async function auditRoutes(browser) {
  for (const [vpName, viewport] of Object.entries(VIEWPORTS)) {
    for (const lang of ["en", "fil"]) {
      const context = await browser.newContext({ viewport, deviceScaleFactor: vpName === "mobile" ? 2 : 1 });
      const page = await context.newPage();
      await page.goto(BASE + "/", { waitUntil: "networkidle" });
      await setLang(page, lang);
      for (const route of ROUTES) {
        const label = `[${vpName} ${lang.toUpperCase()} ${route}]`;
        const done = track(page, label);
        await page.goto(BASE + route, { waitUntil: "networkidle" });
        const htmlLang = await page.evaluate(() => document.documentElement.lang);
        if (htmlLang !== lang) fail(`${label} <html lang> is "${htmlLang}"`);
        await scrollThrough(page);
        await checkImages(page, label);
        await checkOverflow(page, label);
        done();
        page.removeAllListeners("console");
        page.removeAllListeners("pageerror");
        page.removeAllListeners("requestfailed");
        if (SHOTS && (route === "/" || route === "/workspace")) {
          const name = `${route === "/" ? "landing" : "workspace"}-${vpName}-${lang}`;
          await page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: vpName === "mobile" || route === "/" });
        }
      }
      await context.close();
    }
  }
}

async function interactions(browser) {
  console.log("\nInteractions");
  const context = await browser.newContext({ viewport: VIEWPORTS.desktop });
  const page = await context.newPage();
  const done = track(page, "[interactions]");
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await setLang(page, "en");

  // No command palette: no ⌘K badge anywhere, and the shortcut does nothing.
  for (const route of ["/", "/workspace"]) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    const text = await page.evaluate(() => document.body.innerText);
    const kbd = await page.locator("kbd").count();
    check(!/⌘|Ctrl\s*\+?\s*K/i.test(text) && kbd === 0, `${route} has no ⌘K badge`, `${route} shows a ⌘K badge/kbd`);
    await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur());
    await page.keyboard.press("Meta+k");
    await page.keyboard.press("Control+k");
    const dialogs = await page.locator("dialog[open]").count();
    const focused = await page.evaluate(() => document.activeElement?.getAttribute("data-testid"));
    check(dialogs === 0 && !focused, `${route} ⌘K/Ctrl+K opens nothing`, `${route} shortcut reacted (dialogs=${dialogs}, focus=${focused})`);
  }

  // Landing: inline hero search with live dropdown, Enter navigates.
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.locator("[data-testid=hero-search]").click();
  await page.keyboard.type("malinta");
  await page.waitForSelector("[data-testid=search-dropdown] [data-search-result]");
  const first = await page.locator("[data-search-result]").first().innerText();
  check(first.includes("Malinta"), `hero inline search shows "${first.split("\n")[0]}"`, `hero search first result: ${first}`);
  await page.keyboard.press("Enter");
  await page.waitForURL("**/barangays#malinta");
  ok("Enter navigates to /barangays#malinta");

  // Landing: submitting with the Search button also works.
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.locator("[data-testid=hero-search]").fill("scholarship");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await page.waitForURL("**/services#dr-pio-scholarship");
  ok("Search button submits to /services#dr-pio-scholarship");

  // Workspace: inline header search finds a hotline by number and opens it on click.
  await page.goto(BASE + "/workspace", { waitUntil: "networkidle" });
  await page.locator("[data-testid=header-search]:visible").click();
  await page.keyboard.type("8352-4000");
  await page.waitForSelector("[data-testid=search-dropdown] [data-search-result]");
  const hot = page.locator("[data-testid=search-dropdown] [data-search-result]").first();
  check((await hot.innerText()).includes("Police"), "workspace inline search finds police hotline by number", `workspace search: ${await hot.innerText()}`);
  await hot.click();
  await page.waitForURL("**/emergency#police");
  ok("clicking a result navigates to /emergency#police");

  // Audience tabs switch Quick Citizen Tasks.
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const before = await page.locator("[data-testid=quick-tasks]").innerText();
  await page.getByRole("tab", { name: "Students & PLV" }).click();
  const after = await page.locator("[data-testid=quick-tasks]").innerText();
  const badge = await page.locator("[data-testid=audience-badge]").innerText();
  check(after !== before && after.includes("Scholarship") && badge === "For Students", "Audience tab 'Students & PLV' switches Quick Tasks", "Audience tabs did not switch tasks");
  await page.getByRole("tab", { name: "Visitors" }).click();
  check((await page.locator("[data-testid=quick-tasks]").innerText()).includes("Discover Landmarks"), "Audience tab 'Visitors' switches Quick Tasks", "Visitors tab did not switch tasks");

  // District toggle on the landing finder.
  const list = page.locator("[data-testid=barangay-finder-list] li");
  const d1 = await list.count();
  await page.locator("[data-district='2']").first().click();
  const d2 = await list.count();
  const d2Text = await page.locator("[data-testid=barangay-finder-list]").innerText();
  check(d1 === 24 && d2 === 9 && d2Text.includes("Maysan") && d2Text.includes("Paso de Blas"), `District toggle: D1=${d1}, D2=${d2} (incl. Maysan, Paso de Blas)`, `District toggle counts D1=${d1}, D2=${d2}`);

  // Barangay directory totals.
  await page.goto(BASE + "/barangays", { waitUntil: "networkidle" });
  const c1 = await page.locator("[data-testid=district-1-list] > li").count();
  const c2 = await page.locator("[data-testid=district-2-list] > li").count();
  check(c1 === 24 && c2 === 9, "/barangays lists 24 + 9 = 33", `/barangays lists ${c1} + ${c2}`);
  await page.locator("[data-testid=barangay-search]").fill("pulo");
  const pulo = await page.locator("[data-testid=barangay-count]").innerText();
  check(pulo.startsWith("2"), `barangay search "pulo" → ${pulo}`, `barangay search "pulo" → ${pulo}`);

  // Language toggle switches copy and persists across navigation.
  await page.goto(BASE + "/workspace", { waitUntil: "networkidle" });
  await page.locator("[data-lang-option=fil]").first().click();
  const navFil = await page.locator("aside nav").first().innerText();
  await page.goto(BASE + "/services", { waitUntil: "networkidle" });
  const h1 = await page.locator("h1").innerText();
  const stored = await page.evaluate(() => localStorage.getItem("ov-lang"));
  check(navFil.includes("Serbisyo ng Lungsod") && h1 === "Serbisyo ng Lungsod" && stored === "fil", "EN | FIL toggle switches copy and persists in localStorage", `Language toggle: nav="${navFil.slice(0, 40)}", h1="${h1}", stored=${stored}`);
  await page.locator("[data-lang-option=en]").first().click();
  check((await page.locator("h1").innerText()) === "City Services", "Switching back to EN works", "Switch back to EN failed");

  // ALERT pill opens the quick modal with a tel: link.
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /ALERT 8352-5000/ }).click();
  const tel = await page.locator("dialog[open] a[href^='tel:']").first().getAttribute("href");
  check(tel === "tel:+63283525000", "ALERT pill modal exposes tel:+63283525000", `ALERT modal tel: ${tel}`);
  await page.keyboard.press("Escape");
  done();
  await context.close();

  // Mobile drawer.
  const m = await browser.newContext({ viewport: VIEWPORTS.mobile });
  const mp = await m.newPage();
  await mp.goto(BASE + "/workspace", { waitUntil: "networkidle" });
  await mp.locator("[data-testid=drawer-open]").click();
  await mp.waitForTimeout(400);
  const open = await mp.locator("#mobile-drawer").getAttribute("data-open");
  await mp.locator("#mobile-drawer").getByRole("link", { name: /Emergency/ }).click();
  await mp.waitForURL("**/emergency");
  await mp.waitForTimeout(400);
  const closed = await mp.locator("#mobile-drawer").getAttribute("data-open");
  check(open === "true" && closed === "false", "Mobile drawer opens, navigates and closes", `Drawer open=${open} closed=${closed}`);
  await m.close();
}

const browser = await chromium.launch();
if (SHOTS) await mkdir(SHOTS, { recursive: true });
console.log(`Verifying ${BASE}\n`);
await auditRoutes(browser);
await interactions(browser);
await browser.close();

console.log(`\n${failures.length ? `${failures.length} failure(s)` : "All checks passed"}`);
process.exit(failures.length ? 1 : 0);
