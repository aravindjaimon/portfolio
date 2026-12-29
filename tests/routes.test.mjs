// Run against a local production preview with an existing Playwright installation.
// PORTFOLIO_URL=http://localhost:3387 PLAYWRIGHT_MODULE=/path/to/playwright node --test tests/routes.test.mjs
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

const preview = process.env.PORTFOLIO_URL;

test(
  "portfolio pages survive hydration and client navigation without unsafe-eval",
  {
    skip: !preview && "Set PORTFOLIO_URL to the running loopback preview",
    timeout: 150000,
  },
  async (t) => {
    const { origin, hostname, protocol } = new URL(preview);
    assert.ok(
      ["localhost", "127.0.0.1"].includes(hostname) && protocol === "http:"
    );
    const { chromium } = createRequire(import.meta.url)(
      process.env.PLAYWRIGHT_MODULE || "playwright"
    );
    const browser = await chromium.launch({
      args: ["--disable-background-networking"],
    });
    t.after(() => browser.close());
    const page = await browser.newPage({
      viewport: {
        width: Number(process.env.PORTFOLIO_WIDTH || 1280),
        height: process.env.PORTFOLIO_WIDTH === "320" ? 640 : 844,
      },
      serviceWorkers: "block",
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(9000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text().slice(0, 250));
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
    });
    await page.route("**/*", async (route) => {
      const request = route.request();
      // The standalone build can include these integrations. Keep the test offline.
      const url = new URL(request.url());
      if (
        url.origin === "https://giscus.app" ||
        (url.origin === origin && url.pathname.startsWith("/_vercel/insights/"))
      ) {
        return route.fulfill({
          status: 200,
          contentType:
            request.resourceType() === "script"
              ? "text/javascript"
              : "text/html",
          body: "",
        });
      }
      if (url.origin !== origin) return route.abort();
      if (request.resourceType() !== "document") return route.continue();
      // Enforce the failure condition even against a build with no preview CSP.
      const response = await route.fetch({ maxRedirects: 0 });
      const headers = response.headers();
      const csp = headers["content-security-policy"];
      if (!csp)
        headers["content-security-policy"] =
          "script-src 'self' 'unsafe-inline'";
      else assert.ok(!csp.includes("'unsafe-eval'"));
      await route.fulfill({ response, headers });
    });

    const sitemap = await page.request.get(origin + "/sitemap.xml", {
      maxRedirects: 0,
    });
    assert.equal(sitemap.status(), 200);
    const paths = [
      ...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
    ].map((m) => new URL(m[1]).pathname);
    const projects = paths.filter((p) => p.startsWith("/projects/"));
    const tags = paths.filter((p) => p.startsWith("/blog/tag/"));
    const post = "/blog/building-raftstack-cli";
    assert.ok(projects.includes("/projects/rag-ai-assistant"));
    assert.ok(projects.includes("/projects/cross-platform-productivity-suite"));
    const headings = new Map();
    const navigated = new Set();
    async function check(path) {
      await page.locator("main h1").first().waitFor();
      if (headings.has(path))
        await page.waitForFunction(
          (title) => document.querySelector("main h1")?.innerText === title,
          headings.get(path)
        );
      if (projects.includes(path) || path === post)
        await page.locator("main article h2").first().waitFor();
      if (path === post) {
        await page.waitForFunction(
          () => document.querySelectorAll(".mermaid-container svg").length === 5
        );
        await page.getByRole("button", { name: "Copy code" }).first().waitFor();
      }
      if (tags.includes(path))
        await page
          .locator('main article a[href="' + post + '"]')
          .first()
          .waitFor();
      await page.waitForLoadState("networkidle");
      assert.deepEqual(
        errors,
        [],
        path + " browser errors: " + errors.join("\n")
      );
      assert.equal(new URL(page.url()).pathname, path);
      const heading = await page.locator("main h1").first().innerText();
      assert.ok(heading.trim());
      if (headings.has(path)) assert.equal(heading, headings.get(path));
      else headings.set(path, heading);
      assert.doesNotMatch(
        await page.locator("body").innerText(),
        /Application error:|Diagram Error/
      );
    }
    for (const path of paths) {
      const response = await page.goto(origin + path);
      assert.equal(response.status(), 200, path);
      await check(path);
    }
    t.diagnostic("Direct loads: " + paths.join(", "));
    await page.goto(origin + "/");
    await check("/");
    const doc = await page.evaluateHandle(() => document);
    async function click(path) {
      const link = page.locator('a[href="' + path + '"]').first();
      if (!(await link.isVisible()) && projects.includes(path))
        await page.locator("#others-title").click();
      await link.click();
      await page.waitForURL(origin + path);
      await check(path);
      assert.ok(
        await doc.evaluate((d) => d === document),
        "Unexpected document reload"
      );
      navigated.add(path);
    }
    for (const project of projects) {
      await click(project);
      await click("/");
    }
    await click("/blog");
    await click(post);
    for (const tag of tags) {
      await click(tag);
      await click(post);
    }
    assert.deepEqual(navigated, new Set(paths));
    t.diagnostic(
      "Client navigation reached all " +
        navigated.size +
        " pages in the same document."
    );

    async function traverse(direction, path, hash = "") {
      await page[direction]();
      await page.waitForURL(origin + path + hash);
      await check(path);
      assert.ok(
        await doc.evaluate((d) => d === document),
        "History reloaded the page"
      );
    }

    async function inView(id, returnTag) {
      await page.waitForFunction(
        ({ id, returnTag }) => {
          // Back may restore the scroll offset at departure (the article header)
          // or follow the fragment. Both must show the correct article.
          if (returnTag) {
            const tag = document.querySelector(
              'main header a[href="' + returnTag + '"]'
            );
            const box = tag?.getBoundingClientRect();
            if (box && box.height && box.top >= 0 && box.bottom <= innerHeight)
              return true;
          }
          const target = document.getElementById(id);
          if (!target || (!returnTag && document.activeElement !== target))
            return false;
          const rect = target.getBoundingClientRect();
          return rect.height > 0 && rect.top >= 0 && rect.top < innerHeight;
        },
        { id, returnTag }
      );
    }

    // A fragment entry must restore the article, even after visiting a tag.
    for (const [id, tag, toc] of [
      ["what-was-going-wrong", "/blog/tag/cli", true],
      ["the-80%-rule", "/blog/tag/developer%20experience", false],
    ]) {
      const hash = "#" + encodeURIComponent(id);
      const toggle = page.getByRole("button", { name: "Table of Contents" });
      if (toc && (await toggle.isVisible())) await toggle.click();
      await page
        .locator(
          (toc ? "nav" : "main article") + ' a[href="' + hash + '"]:visible'
        )
        .first()
        .click();
      await page.waitForURL(origin + post + hash);
      await inView(id);
      await click(tag);
      await traverse("goBack", post, hash);
      await inView(id, tag);
      await traverse("goForward", tag);
      await traverse("goBack", post, hash);
      await inView(id, tag);
    }

    const summary = page.locator("#others-title");
    const expanded = () => summary.evaluate((el) => el.parentElement.open);
    for (const slug of [
      "rag-ai-assistant",
      "educational-management-platform",
    ]) {
      await click("/");
      assert.equal(
        await expanded(),
        false,
        "Fresh visit inherited disclosure state"
      );
      const skills = page.locator("#work details.skills");
      assert.equal(await skills.evaluate((el) => el.open), false);
      const showSkills = slug === "educational-management-platform";
      if (showSkills) await skills.locator("summary").click();
      await summary.click();
      const project = "/projects/" + slug;
      await click(project);
      for (let trip = 0; trip < 2; trip++) {
        if (trip) await traverse("goForward", project);
        await traverse("goBack", "/");
        assert.equal(await expanded(), true);
        assert.equal(await skills.evaluate((el) => el.open), showSkills);
        await inView("work-" + slug);
      }
      await summary.click();
      assert.equal(await expanded(), false);
      await click("/blog");
      await traverse("goBack", "/");
      assert.equal(await expanded(), false, "Manual close was undone");
      await traverse("goForward", "/blog");
    }
  }
);

test(
  "local feeds, icons, metadata and API validation",
  {
    skip: !preview && "Set PORTFOLIO_URL to the running loopback preview",
  },
  async () => {
    const { origin, hostname, protocol } = new URL(preview);
    assert.ok(
      ["localhost", "127.0.0.1"].includes(hostname) && protocol === "http:"
    );
    async function request(path, status = 200, method = "GET") {
      assert.ok(path.startsWith("/") && !path.startsWith("//"));
      const response = await fetch(origin + path, {
        method,
        redirect: "manual",
        ...(method === "POST"
          ? { body: "{}", headers: { "content-type": "application/json" } }
          : {}),
      });
      assert.equal(response.status, status, method + " " + path);
      return response;
    }
    const feed = await (await request("/feed.xml")).text();
    const logo = new URL(feed.match(/<image>\s*<url>([^<]+)<\/url>/)[1]);
    const manifest = await (await request("/manifest.webmanifest")).json();
    for (const path of new Set([
      logo.pathname,
      ...manifest.icons.map((icon) => icon.src),
      "/twitter-image",
      "/opengraph-image",
      "/favicon.ico",
    ])) {
      assert.match(
        (await request(path)).headers.get("content-type"),
        /^image\/png/
      );
    }
    assert.match(await (await request("/robots.txt")).text(), /Sitemap:/);
    assert.ok(
      (await (await request("/.well-known/api-catalog")).json()).linkset.length
    );
    assert.ok((await (await request("/openapi.json")).json()).openapi);
    assert.equal((await (await request("/api/health")).json()).status, "ok");
    // Empty payloads and unauthenticated requests only. Never subscribe or send.
    await request("/api/newsletter", 405);
    await request("/api/newsletter", 400, "POST");
    await request("/api/newsletter/send", 401);
    await request("/api/newsletter/send", 401, "POST");
    for (const path of [
      "/no-such-page",
      "/projects/no-such-project",
      "/blog/no-such-post",
      ...["/projects/", "/blog/", "/blog/tag/"].flatMap((prefix) =>
        ["%", "a%xy", "%A", "100%25", "a%2525"].map((slug) => prefix + slug)
      ),
    ])
      await request(path, 404);
  }
);
