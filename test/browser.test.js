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
      let earlyScroll;
      if (location.hash === "#contact") {
        document.addEventListener("DOMContentLoaded", () => {
          document.getElementById("contact").scrollIntoView({ behavior: "instant" });
          earlyScroll = scrollY;
        }, true);
      }
      document.addEventListener("DOMContentLoaded", async () => {
        const twoFrames = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const root = document.documentElement;
        const pending = root.classList.contains("page-pending");
        const held = getComputedStyle(document.querySelector(".page-cover")).animationPlayState === "paused";
        while (root.classList.contains("page-pending")) await new Promise(requestAnimationFrame);
        const ok = pending && held && document.fonts.status === "loaded" && await (${check})();
        fetch("/result/" + ok);
      });
    </script></body>`);
  const result = Promise.withResolvers();
  const images = [];
  const server = createServer((req, res) => {
    if (req.url === route) {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      if (path.includes("#") && route === "/filosofia/") {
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

test("scroll starts the portrait entrance even when the image stalls", { timeout: 15000 }, t =>
  checkPage(t, "/sobre/#stalled", "600,600", async () => {
    const photo = document.querySelector(".cv-img-header");
    if (!photo.classList.contains("reveal-pending")) return false;
    window.scrollBy({ top: photo.getBoundingClientRect().top - innerHeight + 20, behavior: "instant" });
    await twoFrames();
    await twoFrames();
    const properties = photo.getAnimations().map(animation => animation.transitionProperty);
    return !photo.classList.contains("reveal-pending") &&
      properties.includes("transform") && properties.includes("opacity");
  }));

test("book is centered before reveal even when the portrait stalls", { timeout: 15000 }, t =>
  checkPage(t, "/filosofia/#anpof-coluna-01", "600,844", () => {
    const book = document.querySelector(".book-item.is-open:target")?.getBoundingClientRect();
    if (!book || Math.abs(book.top + book.height / 2 - innerHeight / 2) > 2 || performance.now() >= 3900) return false;
    const next = document.querySelector(".book-item:not(.is-open)");
    next.querySelector(".book-spine").click();
    return location.hash === `#${next.id}` && document.querySelector(".language-switcher").hash === location.hash;
  }));

test("mobile project keeps the hero separate and shows the description after all photos", { timeout: 15000 }, t =>
  checkPage(t, "/desan/", "390,844", () => {
    const photos = [...document.querySelectorAll(".project-img-container img")];
    const text = document.querySelector(".project-reading");
    const intro = document.querySelector(".project-description");
    return Math.abs(photos[0].getBoundingClientRect().top - innerHeight) <= 1 && !intro.offsetHeight &&
      text.offsetHeight > 0 && text.textContent.trim() === intro.textContent.trim() &&
      photos.every(photo => photo.getBoundingClientRect().bottom < text.getBoundingClientRect().top);
  }));

test("mobile project cover recedes as the gallery scrolls over it", { timeout: 15000 }, t =>
  checkPage(t, "/desan/", "390,844", async () => {
    const cover = document.querySelector(".project-container");
    const initial = cover.getBoundingClientRect().top;
    window.scrollTo({ top: innerHeight * 0.3, behavior: "instant" });
    await twoFrames();
    const shift = initial - cover.getBoundingClientRect().top;
    const opacity = Number(getComputedStyle(cover).opacity);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !CSS.supports("animation-range: exit-crossing 0% exit-crossing 55svh")) {
      return opacity === 1 && Math.abs(shift - scrollY) < 1;
    }
    if (!(shift > 0 && shift < scrollY && opacity > 0 && opacity < 1)) return false;
    window.scrollTo({ top: 0, behavior: "instant" });
    await twoFrames();
    return getComputedStyle(cover).opacity === "1" && Math.abs(cover.getBoundingClientRect().top - initial) < 1;
  }));

test("Philosophy waits for the visible portrait", { timeout: 15000 }, t =>
  checkPage(t, "/filosofia/", "1440,900", () => {
    const image = document.querySelector(".philosophy-img");
    return image.complete && image.naturalWidth > 0;
  }));

test("desktop About shows the portrait and contacts before the FAQ", { timeout: 15000 }, t =>
  checkPage(t, "/sobre/", "1440,900", () => {
    const image = document.querySelector(".cv-img-header img");
    return image.complete && image.naturalWidth > 0 &&
      image.getBoundingClientRect().top < innerHeight &&
      document.querySelector("#contact").getBoundingClientRect().top < innerHeight &&
      document.querySelector(".cv-content").getBoundingClientRect().top >= innerHeight;
  }));

test("desktop About footer returns to the full introduction", { timeout: 15000 }, t =>
  checkPage(t, "/sobre/", "1440,900", async () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
    await twoFrames();
    document.querySelector(".footer-contact").click();
    await twoFrames();
    return location.hash === "#contact" && scrollY === 0 &&
      [".cv-intro-text", ".cv-img-header", "#contact"].every(selector => {
        const rect = document.querySelector(selector).getBoundingClientRect();
        return rect.top >= 0 && rect.bottom <= innerHeight;
      });
  }));

test("mobile contact hides navigation even if the browser already jumped to the anchor", { timeout: 15000 }, t =>
  checkPage(t, "/sobre/#contact", "390,844", async () => {
    await twoFrames();
    if (!(earlyScroll > 80) || !document.querySelector(".nav--hidden")) return false;
    if (document.querySelector(".cv-content").getBoundingClientRect().bottom > 0) return false;
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
    await twoFrames();
    document.querySelector(".cv-intro-text").style.minHeight = "80svh";
    await twoFrames();
    await twoFrames();
    if (!document.querySelector(".nav--hidden")) return false;
    window.scrollBy({ top: -40, behavior: "instant" });
    await twoFrames();
    return !document.querySelector(".nav--hidden");
  }));

test("mobile contact hash hides navigation after a short jump on the same page", { timeout: 15000 }, t =>
  checkPage(t, "/sobre/", "390,844", async () => {
    document.getElementById("contact").scrollIntoView({ behavior: "instant" });
    await twoFrames();
    window.scrollBy({ top: -40, behavior: "instant" });
    await twoFrames();
    if (document.querySelector(".nav--hidden")) return false;
    document.querySelector(".mobile-menu-btn").click();
    document.querySelector(".menu-footer a").click();
    await twoFrames();
    return location.hash === "#contact" && document.querySelector(".mobile-overlay").inert &&
      !!document.querySelector(".nav--hidden");
  }));

for (const [route, size] of [["/sobre/", "390,844"], ["/en/about/", "375,667"]]) {
  test(`${route} orders contacts by width and hides the duplicate footer link`, { timeout: 15000 }, t =>
    checkPage(t, route, size, async () => {
      const links = [...document.querySelectorAll("#contact a")];
      const email = links.at(-1);
      const title = document.querySelector(".nav-title");
      if (email.protocol !== "mailto:" || getComputedStyle(email).fontWeight !== getComputedStyle(title).fontWeight) return false;
      const footer = document.querySelector(".footer-contact");
      const visible = () => getComputedStyle(footer).visibility === "visible";
      if (!visible() || !links.every((a, i) => !i || a.offsetWidth >= links[i - 1].offsetWidth)) return false;
      links[0].scrollIntoView({ behavior: "instant" });
      await twoFrames();
      return !visible();
    }));

  test(`${route} centers the introduction before the FAQ and contacts`, { timeout: 15000 }, t =>
    checkPage(t, route, size, () => {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector(".cv-intro-text"));
      const text = range.getBoundingClientRect();
      const faq = document.querySelector(".cv-content").getBoundingClientRect();
      const contacts = document.querySelector("#contact").getBoundingClientRect();
      return Math.abs(text.top + text.bottom - innerHeight) <= 6 &&
        faq.top >= innerHeight && contacts.top >= faq.bottom;
    }));
}
