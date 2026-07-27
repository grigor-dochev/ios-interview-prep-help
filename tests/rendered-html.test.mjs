import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

for (const page of [
  { file: "index.html", content: /Interview Prep/ },
  { file: "privacy/index.html", content: /Privacy Policy/ },
  { file: "support/index.html", content: /Support/ },
]) {
  test(`statically exports ${page.file}`, async () => {
    const html = await readFile(
      new URL(`../out/${page.file}`, import.meta.url),
      "utf8",
    );

    assert.match(html, page.content);
  });
}

for (const file of ["privacy/index.html", "support/index.html"]) {
  test(`${file} includes the public support email`, async () => {
    const html = await readFile(
      new URL(`../out/${file}`, import.meta.url),
      "utf8",
    );

    assert.match(html, /mailto:gdoch9@gmail\.com/);
    assert.match(html, /gdoch9@gmail\.com/);
  });
}

test("Career privacy boundary is published", async () => {
  const privacyHTML = await readFile(
    new URL("../out/privacy/index.html", import.meta.url),
    "utf8",
  );
  const supportHTML = await readFile(
    new URL("../out/support/index.html", import.meta.url),
    "utf8",
  );

  assert.match(privacyHTML, /CVs, job descriptions, and Career reviews/);
  assert.match(supportHTML, /Does my CV sync through iCloud/);
});
