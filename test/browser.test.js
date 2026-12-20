const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const { existsSync, mkdtempSync, readFileSync, rmSync } = require("node:fs");
const { createServer } = require("node:http");
const { tmpdir } = require("node:os");
const { join } = require("node:path");

const chrome = process.env.CHROME_BIN || (process.platform === "darwin"
  ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  : "/usr/bin/google-chrome");

async function checkPage(t, path, size, check) {
  if (!existsSync(chrome)) return t.skip("Set CHROME_BIN to run the browser check");
  const profile = mkdtempSync(join(tmpdir(), "portfolio-"));
  const route = path.split("#")[0];
  const html = readFileSync(`_site${route}index.html`, "utf8")
    .replace("https://cloud.umami.is/script.js", "/analytics.js")
    .replace("</body>", `<script>
      document.addEventListener("DOMContentLoaded", async () => {
        const root = document.documentElement;
        const pending = root.classList.contains("page-pending");
        const held = getComputedStyle(document.querySelector(".page-cover")).animationPlayState === "paused";
        while (root.classList.contains("page-pending")) await new Promise(requestAnimationFrame);
        const ok = pending && held && document.fonts.status === "loaded" && (${check})();
        fetch("/result/" + ok);
      });
    </script></body>`);
  const result = Promise.withResolvers();
  const images = [];
  const server = createServer((req, res) => {
    if (req.url === route) {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      if (path.includes("#")) {
        const split = html.indexOf('<section class="bookshelf-wrapper');
        res.write(html.slice(0, split));
        return setTimeout(() => res.end(html.slice(split)), 500);
      }
      return res.end(html);
    }
    if (req.url === "/analytics.js") return;
    if (req.url.startsWith("/img/opt/")) {
      images.push(req.url);
      if (path.includes("#")) return;
    }
    if (req.url.startsWith("/result/")) {
      result.resolve(req.url);
      return res.end();
    }
    if (/^\/(js|css|fonts|img)\/[\w/-]+\.(js|css|woff2|avif)$/.test(req.url) && existsSync("_site" + req.url)) {
      const ext = req.url.split(".").pop();
      res.setHeader("Content-Type", { css: "text/css", js: "text/javascript", woff2: "font/woff2", avif: "image/avif" }[ext]);
      const delay = ext === "woff2" ? 350 : ext === "avif" && route === "/filosofia/" ? 1750 : 0;
      return setTimeout(() => res.end(readFileSync("_site" + req.url)), delay);
    }
    res.writeHead(404).end();
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const browser = spawn(chrome, [
    "--headless", "--no-first-run", `--user-data-dir=${profile}`,
    `--window-size=${size}`, `http://127.0.0.1:${server.address().port}${path}`,
  ], { stdio: "ignore" });
  browser.on("error", result.reject);
  browser.on("exit", code => result.reject(Error(`Chrome exited (${code})`)));
  t.after(async () => {
    server.close();
    server.closeAllConnections();
    if (browser.kill()) await once(browser, "exit");
    rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  });
  assert.equal(await result.promise, "/result/true");
  if (route === "/design/") assert.deepEqual(images, []);
}

test("landscape menu and archive work before analytics loads", { timeout: 15000 }, t =>
  checkPage(t, "/design/", "568,320", () => {
    const menu = document.querySelector(".mobile-overlay");
    document.querySelector(".mobile-menu-btn").click();
    const fits = !menu.inert && menu.scrollHeight <= menu.clientHeight;
    document.querySelector(".mobile-close-btn").click();
    const tab = document.querySelector("button.archive-tag-container");
    tab.click();
    return fits && tab.getAttribute("aria-expanded") === "true";
  }));

test("home reveals only the rows that fit", { timeout: 15000 }, t =>
  checkPage(t, "/en/", "600,600", () => {
    const rows = document.querySelectorAll("#hero-list li:not(.vh-hidden)");
    return rows.length >= 2 && rows.length <= 5 && rows[rows.length - 1].getBoundingClientRect().bottom <= innerHeight;
  }));

test("book is centered before reveal even when the portrait stalls", { timeout: 15000 }, t =>
  checkPage(t, "/filosofia/#anpof-coluna-01", "600,844", () => {
    const book = document.querySelector(".book-item.is-open:target")?.getBoundingClientRect();
    return book && Math.abs(book.top + book.height / 2 - innerHeight / 2) <= 2 && performance.now() < 3900;
  }));

test("Philosophy waits for the visible portrait", { timeout: 15000 }, t =>
  checkPage(t, "/filosofia/", "1440,900", () => {
    const image = document.querySelector(".philosophy-img");
    return image.complete && image.naturalWidth > 0;
  }));

for (const [route, size] of [["/sobre/", "1440,900"], ["/en/about/", "390,844"]]) {
  test(`${route} centers the introduction before the FAQ and contacts`, { timeout: 15000 }, t =>
    checkPage(t, route, size, () => {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector(".cv-intro-text"));
      const text = range.getBoundingClientRect();
      const faq = document.querySelector(".cv-content").getBoundingClientRect();
      const contacts = document.querySelector(".cv-grid").getBoundingClientRect();
      return Math.abs(text.top + text.bottom - innerHeight) <= 6 &&
        faq.top >= innerHeight && contacts.top >= faq.bottom;
    }));
}
