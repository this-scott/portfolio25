import { chromium } from "playwright-core";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

function parseArgs(argv) {
  const opts = {
    url: "http://localhost:3000",
    out: ".screenshots",
    viewports: [
      { width: 1920, height: 1080 },
      { width: 1440, height: 900 },
      { width: 390, height: 844 },
    ],
    wait: 1500,
    full: false,
    steps: true,
    label: "",
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--url" && argv[i + 1]) {
      opts.url = argv[++i];
    } else if (arg === "--out" && argv[i + 1]) {
      opts.out = argv[++i];
    } else if (arg === "--viewport" && argv[i + 1]) {
      opts.viewports = argv[++i].split(",").map((pair) => {
        const [w, h] = pair.toLowerCase().split("x").map(Number);
        if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
          throw new Error(`Invalid viewport "${pair}". Expected WxH (e.g. 1920x1080).`);
        }
        return { width: w, height: h };
      });
    } else if (arg === "--wait" && argv[i + 1]) {
      opts.wait = Number(argv[++i]);
    } else if (arg === "--full") {
      opts.full = true;
    } else if (arg === "--no-steps") {
      opts.steps = false;
    } else if (arg === "--label" && argv[i + 1]) {
      opts.label = argv[++i];
    } else if (arg === "--help" || arg === "-h") {
      console.log(`Usage: node scripts/capture.mjs [options]
  --url <url>             Target URL (default: http://localhost:3000)
  --out <dir>             Output directory (default: .screenshots)
  --viewport <WxH,...>    Comma-separated viewports (default: 1920x1080,1440x900,390x844)
  --wait <ms>             Settle wait after load (default: 1500)
  --full                  Also capture an expanded full-page PNG
  --no-steps              Capture only the initial viewport (skip scrolled chunks)
  --label <name>          Optional filename prefix
`);
      process.exit(0);
    }
  }

  return opts;
}

function findCachedChromium() {
  if (process.env.CHROMIUM_PATH && fs.existsSync(process.env.CHROMIUM_PATH)) {
    return process.env.CHROMIUM_PATH;
  }

  const cacheDir = path.join(os.homedir(), ".cache", "ms-playwright");
  if (!fs.existsSync(cacheDir)) return undefined;

  const entries = fs.readdirSync(cacheDir).sort().reverse();

  for (const entry of entries.filter((name) => name.startsWith("chromium_headless_shell-"))) {
    const entryDir = path.join(cacheDir, entry);
    for (const sub of ["chrome-headless-shell-linux64", "chrome-linux"]) {
      const candidate = path.join(entryDir, sub, "chrome-headless-shell");
      if (fs.existsSync(candidate)) return candidate;
    }
  }

  for (const entry of entries.filter((name) => name.startsWith("chromium-"))) {
    const entryDir = path.join(cacheDir, entry);
    for (const sub of ["chrome-linux64", "chrome-linux"]) {
      const candidate = path.join(entryDir, sub, "chrome");
      if (fs.existsSync(candidate)) return candidate;
    }
  }

  return undefined;
}

async function waitForPage(page, waitMs) {
  await page.waitForLoadState("domcontentloaded");
  await page.evaluate(() => document.fonts?.ready);
  if (waitMs > 0) await page.waitForTimeout(waitMs);
}

async function collectLayoutMetrics(page) {
  return page.evaluate(() => {
    const isScrollable = (el) => {
      const style = getComputedStyle(el);
      return (
        /(auto|scroll)/.test(style.overflowY) &&
        el.scrollHeight > el.clientHeight + 2
      );
    };

    const innerScroll = [...document.querySelectorAll("div, main")].find(isScrollable) || null;
    const scroller = innerScroll || document.scrollingElement || document.documentElement;
    const main = document.querySelector("main");
    const mainRect = main ? main.getBoundingClientRect() : null;

    const sections = [...document.querySelectorAll("main > div[id], main section[id]")]
      .map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          id: el.id,
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        };
      });

    return {
      usesInnerScroller: Boolean(innerScroll),
      scrollHeight: scroller.scrollHeight,
      clientHeight: scroller.clientHeight,
      docOverflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      bodyOverflowX: document.body.scrollWidth - document.body.clientWidth,
      scrollerOverflowX: scroller.scrollWidth - scroller.clientWidth,
      mainWidth: mainRect ? Math.round(mainRect.width) : null,
      mainLeft: mainRect ? Math.round(mainRect.left) : null,
      sections,
    };
  });
}

async function captureViewport(browser, opts, viewport) {
  const tag = `${opts.label ? `${opts.label}-` : ""}${viewport.width}x${viewport.height}`;
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();

  const consoleErrors = [];
  page.on("pageerror", (err) => consoleErrors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });

  await page.goto(opts.url, { waitUntil: "domcontentloaded", timeout: 30000 });
  await waitForPage(page, opts.wait);

  const metrics = await collectLayoutMetrics(page);
  const files = [];

  const firstPath = path.join(opts.out, `${tag}-01-top.png`);
  await page.screenshot({ path: firstPath });
  files.push(firstPath);

  if (opts.steps && metrics.scrollHeight > metrics.clientHeight + 20) {
    // Disable smooth/snap briefly so step captures land cleanly on exact scroll offsets
    await page.evaluate(() => {
      const style = document.createElement("style");
      style.id = "__capture-override";
      style.textContent = "* { scroll-behavior: auto !important; scroll-snap-type: none !important; }";
      document.head.appendChild(style);
    });

    const stepSize = Math.round(metrics.clientHeight * 0.9);
    let idx = 2;
    for (let y = stepSize; y < metrics.scrollHeight; y += stepSize) {
      const targetY = Math.min(y, Math.max(0, metrics.scrollHeight - metrics.clientHeight));
      await page.evaluate((pos) => {
        const isScrollable = (el) => {
          const s = getComputedStyle(el);
          return /(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 2;
        };
        const scroller =
          [...document.querySelectorAll("div, main")].find(isScrollable) ||
          document.scrollingElement ||
          document.documentElement;
        scroller.scrollTop = pos;
      }, targetY);
      await page.waitForTimeout(250);
      const stepPath = path.join(opts.out, `${tag}-${String(idx).padStart(2, "0")}.png`);
      await page.screenshot({ path: stepPath });
      files.push(stepPath);
      idx++;
      if (targetY >= metrics.scrollHeight - metrics.clientHeight) break;
    }

    await page.evaluate(() => document.getElementById("__capture-override")?.remove());
  }

  if (opts.full) {
    await page.evaluate(() => {
      const isScrollable = (el) => {
        const s = getComputedStyle(el);
        return /(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 2;
      };
      const inner = [...document.querySelectorAll("div, main")].find(isScrollable);
      if (inner) {
        inner.scrollTop = 0;
        inner.style.height = "auto";
        inner.style.maxHeight = "none";
        inner.style.overflow = "visible";
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(250);
    const fullPath = path.join(opts.out, `${tag}-full.png`);
    await page.screenshot({ path: fullPath, fullPage: true });
    files.push(fullPath);
  }

  console.log(`\n[${tag}]`);
  console.log(`  main: width=${metrics.mainWidth}px, left=${metrics.mainLeft}px`);
  console.log(
    `  scroll: ${metrics.scrollHeight}px total / ${metrics.clientHeight}px viewport (innerScroller=${metrics.usesInnerScroller})`
  );
  console.log(
    `  overflowX: doc=${metrics.docOverflowX}px, body=${metrics.bodyOverflowX}px, scroller=${metrics.scrollerOverflowX}px`
  );
  if (metrics.sections.length > 0) {
    console.log(
      `  sections: ${metrics.sections.map((s) => `${s.id} (${s.width}x${s.height})`).join(", ")}`
    );
  }
  console.log(`  saved: ${files.join(", ")}`);
  if (consoleErrors.length > 0) {
    console.log(`  console errors (${consoleErrors.length}):`);
    for (const err of consoleErrors) console.log(`    - ${err}`);
  }

  await context.close();
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  fs.mkdirSync(opts.out, { recursive: true });

  const executablePath = findCachedChromium();
  if (executablePath) {
    console.log(`Using Chromium: ${executablePath}`);
  } else {
    console.log("No cached Chromium found in ~/.cache/ms-playwright; using Playwright default.");
  }

  const browser = await chromium.launch({
    headless: true,
    executablePath,
  });

  try {
    for (const viewport of opts.viewports) {
      await captureViewport(browser, opts, viewport);
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
