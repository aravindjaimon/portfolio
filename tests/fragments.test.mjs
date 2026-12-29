// CHROME=/path/to/chrome-headless-shell node --test tests/fragments.test.mjs
// Set PORTFOLIO_BUILD to test an isolated Next output directory.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

// Runs inside the browser. Use real fragment navigation and session history.
async function exercise(destination, staleOffset) {
  const settle = () => new Promise((resolve) => setTimeout(resolve, 100));
  const results = [];
  function record() {
    const target = document.querySelector(":target");
    // The list can exceed a phone screen. Its first group must be readable,
    // not just a few pixels of the focus ring at the bottom of the viewport.
    const rect = target.getBoundingClientRect();
    const { top } = rect;
    const start = target.querySelector("h2, #skills > div, :scope > strong");
    const bottom =
      rect.height > innerHeight
        ? start.getBoundingClientRect().bottom
        : rect.bottom;
    results.push({
      id: target.id,
      open: Array.from(
        document.querySelectorAll("#work details"),
        (d) => d.open
      ),
      focused: document.activeElement === target,
      visible: bottom > top && top >= -1 && bottom <= innerHeight + 1,
      width: innerWidth,
      top,
      bottom,
      height: innerHeight,
    });
  }

  let originalY;
  if (staleOffset) {
    // Chromium usually realigns the target itself. Reproduce WebKit's saved
    // offset before the production hashchange listener sees the return.
    window.addEventListener("hashchange", () => {
      if (location.hash === "#skills") scrollTo(0, originalY);
    });
  }
  await new Promise((resolve) =>
    addEventListener("load", resolve, { once: true })
  );
  await settle();
  record();
  if (destination) {
    originalY = scrollY;
    location.hash = destination;
    await settle();
    record();
    history.back();
    await settle();
    record();
    history.forward();
    await settle();
    record();
  }
  document.body.textContent = JSON.stringify(results);
}

test("native portfolio bookmarks and disclosure history before hydration", (t) => {
  const build = process.env.PORTFOLIO_BUILD || ".next";
  const page = readFileSync(join(build, "server/app/index.html"), "utf8");
  const main = page.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
  const handler = page.match(
    /<script id="disclosure-history">([\s\S]*?)<\/script>/
  )?.[1];
  assert.ok(
    main && handler,
    "Build the homepage before running the fragment checks"
  );
  const css = [
    ...page.matchAll(/<link rel="stylesheet" href="\/_next\/([^"?]+\.css)/g),
  ]
    .map(([, name]) => readFileSync(join(build, name), "utf8"))
    .join("\n");
  assert.ok(css, "Expected built homepage styles");
  const dir = mkdtempSync(join(build, "fragment-test-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "index.html");

  function run(width, height, hash, destination = "", staleOffset = false) {
    // Only the server markup, styles and pre-hydration history guard. No network.
    writeFileSync(
      file,
      `<!doctype html>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-test'">
    <style>${css.replace(/@font-face\s*\{[^}]*\}/g, "")}</style>
    ${main.replace(/<img\b[^>]*>/g, "")}
    <script nonce="test">
      (${exercise})("${destination}",${staleOffset});
    </script>
    <script nonce="test">${handler}</script>`
    );
    const output = execFileSync(
      process.env.CHROME || "chromium",
      [
        "--disable-background-networking",
        "--host-resolver-rules=MAP * ~NOTFOUND",
        "--headless",
        "--force-prefers-reduced-motion",
        `--window-size=${width},${height}`,
        "--user-data-dir=" + join(dir, "profile"),
        "--virtual-time-budget=2500",
        "--dump-dom",
        pathToFileURL(file).href + "#" + hash,
      ],
      { encoding: "utf8", timeout: 15000 }
    );
    const result = output.match(/<body>(\[.*?\])<\/body>/)?.[1];
    assert.ok(result, "No browser result for #" + hash);
    const steps = JSON.parse(result);
    assert.deepEqual(
      steps.map((s) => s.id),
      destination ? [hash, destination, hash, destination] : [hash]
    );
    for (const [index, step] of steps.entries()) {
      const label = `${width}x${height} #${hash} → ${destination} step ${index}: ${JSON.stringify(step)}`;
      assert.deepEqual([step.width, step.height], [width, height], label);
      assert.equal(step.focused, step.id !== "work", label);
      assert.ok(step.visible, label);
      assert.deepEqual(
        step.open,
        index > 0
          ? [true, true]
          : [hash.startsWith("work-"), hash === "skills"],
        label
      );
    }
  }
  run(320, 640, "work");
  run(320, 640, "others-title");
  for (const [width, height] of [
    [320, 640],
    [390, 844],
    [1280, 820],
  ]) {
    run(width, height, "skills", "work-rag-ai-assistant");
    run(width, height, "skills", "work-educational-management-platform", true);
    run(width, height, "work-rag-ai-assistant", "skills");
  }
});
