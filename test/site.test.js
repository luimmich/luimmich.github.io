const assert = require("node:assert/strict");
const { globSync, readFileSync, statSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

test("local links resolve and page content stays in the selected language", () => {
  const pages = globSync("_site/**/*.html");
  assert.ok(pages.length, "Run npm run build first");
  for (const page of pages) {
    const html = readFileSync(page, "utf8");
    const english = html.includes('<html lang="en-US"');
    for (const [, href] of html.matchAll(/(?:href|src)="((?:https:\/\/luimmich\.github\.io)?\/[^"]*)"/g)) {
      const { pathname, hash } = new URL(href, "https://luimmich.github.io");
      let file = "_site" + decodeURIComponent(pathname);
      if (statSync(file, { throwIfNoEntry: false })?.isDirectory()) file = join(file, "index.html");
      assert.ok(statSync(file, { throwIfNoEntry: false })?.isFile(), `${page}: ${href}`);
      if (hash) assert.ok(readFileSync(file, "utf8").includes(`id="${hash.slice(1)}"`), href);
    }
    const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)[0];
    for (const [, href] of main.matchAll(/href="(\/[^"]*)"/g)) {
      if (href.split("#")[0].endsWith("/")) {
        assert.equal(href.startsWith("/en/"), english, `${page}: ${href}`);
      }
    }
  }
});

test("intro runs once per session, after language routing, unless motion is reduced", () => {
  const html = readFileSync("_site/index.html", "utf8");
  const script = html.match(/<script>([^<]*introSeen[^<]*)<\/script>/)[1];
  assert.ok(html.indexOf(script) < html.indexOf('rel="preload"'));
  assert.match(html, /<script async src="https:\/\/cloud\.umami\.is\/script\.js"/);
  const sessionStorage = new Map();
  const classes = new Set();
  const context = {
    document: { documentElement: { classList: classes } },
    window: { location: { pathname: "/", replace: url => context.window.location.pathname = url } },
    navigator: { language: "en" },
    localStorage: { getItem: () => null },
    sessionStorage: { getItem: key => sessionStorage.get(key), setItem: (key, value) => sessionStorage.set(key, value) },
    matchMedia: () => ({ matches: true }),
    setTimeout() {},
    addEventListener() {},
  };
  vm.runInNewContext(script, context);
  assert.equal(context.window.location.pathname, "/en/");
  assert.equal(classes.size, 0);
  vm.runInNewContext(script, context);
  assert.deepEqual([...classes], ["page-pending", "page-entry", "site-intro"]);
  classes.clear();
  vm.runInNewContext(script, context);
  assert.deepEqual([...classes], ["page-pending", "page-entry"]);
  classes.clear();
  vm.runInNewContext(script, { ...context, matchMedia: () => ({ matches: false }) });
  assert.deepEqual([...classes], ["page-pending"]);
});

test("home articles have matching deep links in both languages", () => {
  const home = require("../src/_data/home.json");
  const books = require("../src/_data/philosophy.json");
  const ids = locale => home[locale].filter(item => item.url.includes("#")).map(item => item.url.split("#")[1]);
  assert.ok(ids("pt").length);
  assert.deepEqual(ids("pt").sort(), ids("en").sort());
  assert.deepEqual(books.pt.map(book => book.id).sort(), books.en.map(book => book.id).sort());
});

function loadAsterism(overrides) {
  const dots = [];
  const nodes = {};
  const preview = [];
  function element() {
    return {
      textContent: "START", dataset: { resume: "RESUME", reset: "RESET", finished: "Time’s up" },
      addEventListener(event, fn) { this[event] = fn; },
      classList: { add() {}, toggle(_, spent) { this.spent = spent; } },
      showModal() {}, appendChild: dot => dots.push(dot), querySelectorAll: () => dots,
      getContext: () => ({
        clearRect() { preview.length = 0; }, beginPath() {}, fill() {}, scale() {},
        arc(x, y) { preview.push([x * (297 / 3508), y * (420 / 4960)]); },
      }),
    };
  }
  const document = {
    ...element(), body: element(), documentElement: { lang: "en-US" }, createElement: element,
    getElementById: id => nodes[id] ??= element(),
  };
  let resize;
  vm.runInNewContext(readFileSync("src/assets/js/asterism.js", "utf8"), {
    document, ResizeObserver: class { constructor(fn) { resize = fn; } observe() {} },
    devicePixelRatio: 2, Audio: class {}, ...overrides,
  });
  document.DOMContentLoaded();
  assert.equal(preview.length, 0);
  resize([{ contentRect: { width: 320 } }]);
  assert.equal(nodes.skyCanvas.width, 640);
  assert.equal(preview.length, 350);
  return { nodes, dots, document, preview };
}

test("timer catches up, pauses between ticks and resets progress on adjustment", async () => {
  let now = 0, tick, alarms = 0;
  const locks = [];
  const { nodes, dots, document } = loadAsterism({
    navigator: { wakeLock: { request() {
      const lock = { release() { this.released = true; } };
      locks.push(lock);
      return lock;
    } } },
    Audio: class { async play() { alarms++; throw Error("blocked"); } },
    Date: { now: () => now }, setTimeout: fn => { tick = fn; }, clearTimeout: () => { tick = null; },
  });
  const start = nodes["btn-start-timer"];
  const display = nodes["time-display"];
  nodes["btn-open-timer"].click();
  start.click();
  await Promise.resolve();
  locks[0].release();
  document.visibilitychange();
  await Promise.resolve();
  assert.equal(locks.length, 2);
  assert.ok(!locks[1].released);
  now = 10000;
  tick();
  assert.equal(display.textContent, "01:50");
  now = 60500;
  start.click();
  assert.ok(locks[1].released);
  assert.equal(dots.filter(dot => dot.classList.spent).length, 30);
  now += 5000;
  start.click();
  now += 59500;
  tick();
  assert.equal(alarms, 1);
  assert.equal(display.textContent, "00:00");
  await Promise.resolve();
  assert.equal(display.textContent, "Time’s up");
  start.click();
  assert.equal(tick, null);
  assert.equal(display.textContent, "02:00");
  start.click();
  now += 60000;
  start.click();
  assert.equal(start.textContent, "RESUME");
  assert.equal(dots.filter(dot => dot.classList.spent).length, 30);
  nodes["btn-time-plus"].click();
  assert.equal(display.textContent, "02:30");
  assert.equal(start.textContent, "START");
  assert.ok(dots.every(dot => !dot.classList.spent));
});

test("PDF retry exports the board selected before shuffling", async () => {
  const circles = [];
  let fail = true;
  class jsPDF {
    constructor() { if (fail) throw Error("offline"); }
    circle(x, y) { circles.push([x, y]); }
    setFillColor() {} rect() {} setFont() {} setFontSize() {} setTextColor() {}
    getTextWidth() { return 10; }
    text() {} save() {}
  }
  const { nodes, preview } = loadAsterism({
    window: { jspdf: { jsPDF } }, fetch: async () => ({ ok: false }), setTimeout() {},
  });
  const download = nodes["btn-download"];
  const label = download.textContent;
  await download.click();
  assert.match(download.textContent, /PDF failed/);
  fail = false;
  const original = preview.slice();
  const saved = download.click();
  nodes["btn-generate"].click();
  await saved;
  assert.notDeepEqual(preview, original);
  assert.deepEqual(circles, original);
  assert.equal(download.textContent, label);
});
