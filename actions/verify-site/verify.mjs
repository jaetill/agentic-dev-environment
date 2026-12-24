// Checks a site right after it was deployed (ADR-0056). Exits 1 if it is not healthy.
//   1. The live page is the one just built. Caches can take a minute, so it waits.
//   2. Every script and stylesheet the page names is really there. A missing file
//      often comes back as the app's own page with a 200, so the type is checked too.
//   3. In a browser, the app starts without an uncaught error and reaches what a
//      signed-out visitor should see.

import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Runs `attempt` until it returns nothing (healthy). Returns the last problem if time runs out. */
export async function until(attempt, { timeout, every }) {
  const end = Date.now() + timeout;
  for (;;) {
    const problem = await attempt().catch((err) => err.message);
    if (!problem) return null;
    if (Date.now() + every > end) return problem;
    await sleep(every);
  }
}

/** The page's own scripts and stylesheets, as full addresses. */
export function assetsOf(html, url) {
  const found = [...html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^"]+)"/g)].map((m) => new URL(m[1], url));
  return found.filter((a) => a.origin === new URL(url).origin && /\.(js|css)$/.test(a.pathname)).map((a) => a.href);
}

export async function pageProblem(url, built) {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) return `${url} answered ${res.status}`;
  const live = await res.text();
  return live.trim() === built.trim() ? null : `${url} still shows a different version`;
}

export async function assetProblem(asset) {
  const res = await fetch(asset);
  if (!res.ok) return `${asset} answered ${res.status}`;
  return res.headers.get('content-type')?.includes('text/html') ? `${asset} is missing (got a web page instead)` : null;
}

export async function appProblem(browser, url, { text, address }) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  try {
    await page.goto(url, { waitUntil: 'commit' });
    if (address) await page.waitForURL((u) => u.href.startsWith(address), { timeout: 20_000, waitUntil: 'commit' });
    if (text) await page.getByText(text).first().waitFor({ timeout: 20_000 });
  } catch (err) {
    errors.push(`never reached ${address || `the text "${text}"`} (${err.message.split('\n')[0]})`);
  } finally {
    await page.close();
  }
  return errors.length ? `The app did not start properly: ${errors.join('; ')}` : null;
}

export async function verify({ url, built, text, address, browser, timeout = 180_000, every = 5_000 }) {
  if (!text && !address) return 'Set expect-text or expect-url: without one, a blank page would pass.';
  const stale = await until(() => pageProblem(url, built), { timeout, every });
  if (stale) return stale;
  for (const asset of assetsOf(built, url)) {
    const missing = await until(() => assetProblem(asset), { timeout: every * 6, every });
    if (missing) return missing;
  }
  // Three tries, however long each takes: a dropped connection should not undo a good deploy.
  let problem;
  for (let tries = 0; tries < 3; tries++) {
    if (tries) await sleep(every);
    problem = await appProblem(browser, url, { text, address });
    if (!problem) return null;
  }
  return problem;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { SITE_URL, DIST, EXPECT_TEXT, EXPECT_URL, PLAYWRIGHT_DIR } = process.env;
  const { chromium } = createRequire(join(PLAYWRIGHT_DIR, 'x.js'))('playwright-core');
  const browser = await chromium.launch();
  const problem = await verify({
    url: SITE_URL,
    built: readFileSync(join(DIST, 'index.html'), 'utf8'),
    text: EXPECT_TEXT,
    address: EXPECT_URL,
    browser,
  });
  await browser.close();
  if (problem) {
    console.log(`::error::${problem}`);
    process.exit(1);
  }
  console.log(`${SITE_URL} is live and healthy.`);
}
